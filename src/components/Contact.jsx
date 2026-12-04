import { useState } from "react";
import { links, profile } from "../data/profile";
import { SectionHead } from "./About";

const ENDPOINT = `https://formspree.io/f/${profile.formspreeId}`;

// Submits to Formspree's JSON API; returns field errors the same way Formspree reports them.
function useFormspree() {
  const [state, setState] = useState({ submitting: false, succeeded: false, errors: [] });

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setState({ submitting: true, succeeded: false, errors: [] });
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        form.reset();
        setState({ submitting: false, succeeded: true, errors: [] });
      } else {
        const data = await res.json().catch(() => ({}));
        const errors = data.errors?.length
          ? data.errors
          : [{ message: "Something went wrong. Please try again." }];
        setState({ submitting: false, succeeded: false, errors });
      }
    } catch {
      setState({
        submitting: false,
        succeeded: false,
        errors: [{ message: "Network error. Please check your connection and try again." }],
      });
    }
  };

  return [state, handleSubmit];
}

function FieldError({ field, prefix, errors }) {
  const error = errors.find((e) => e.field === field);
  if (!error) return null;
  return (
    <span className="field__error">
      {prefix} {error.message}
    </span>
  );
}

export default function Contact() {
  const [state, handleSubmit] = useFormspree();
  const formError = state.errors.find((e) => !e.field);

  return (
    <section id="contact" className="section container">
      <SectionHead index="05" title="Contact">
        For roles, consulting or project enquiries, send a message and I will respond promptly.
      </SectionHead>

      <div className="contact">
        <form className="contact__form card reveal" onSubmit={handleSubmit}>
          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input type="text" name="name" autoComplete="name" placeholder="Your name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@company.com"
                required
              />
              <FieldError prefix="Email" field="email" errors={state.errors} />
            </label>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea name="message" rows="5" placeholder="Briefly describe your enquiry…" required />
            <FieldError prefix="Message" field="message" errors={state.errors} />
          </label>
          <div className="contact__submit">
            <button type="submit" className="btn btn--primary" disabled={state.submitting}>
              {state.submitting ? "Sending…" : "Send message"}
            </button>
            {formError && (
              <p className="field__error" role="alert">
                {formError.message}
              </p>
            )}
            {state.succeeded && (
              <p className="contact__ok" role="status">
                Thanks! I'll get back to you soon.
              </p>
            )}
          </div>
        </form>

        <ul className="contact__links reveal">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.url} target="_blank" rel="noreferrer">
                <span className="contact__label">{l.label}</span>
                <span className="contact__handle">{l.handle}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
          <li>
            <a href={profile.resume} target="_blank" rel="noreferrer">
              <span className="contact__label">Résumé</span>
              <span className="contact__handle">Google Drive</span>
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
