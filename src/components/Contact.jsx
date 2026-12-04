import { useEffect, useRef } from "react";
import { useForm, ValidationError } from "@formspree/react";
import { links, profile } from "../data/profile";
import { SectionHead } from "./About";

export default function Contact() {
  const [state, handleSubmit] = useForm(profile.formspreeId);
  const formRef = useRef(null);

  useEffect(() => {
    if (state.succeeded && formRef.current) formRef.current.reset();
  }, [state.succeeded]);

  return (
    <section id="contact" className="section container">
      <SectionHead index="05" title="Contact">
        For roles, consulting or project enquiries, send a message and I will respond promptly.
      </SectionHead>

      <div className="contact">
        <form ref={formRef} className="contact__form card reveal" onSubmit={handleSubmit}>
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
              <ValidationError prefix="Email" field="email" errors={state.errors} className="field__error" />
            </label>
          </div>
          <label className="field">
            <span>Message</span>
            <textarea name="message" rows="5" placeholder="Briefly describe your enquiry…" required />
            <ValidationError prefix="Message" field="message" errors={state.errors} className="field__error" />
          </label>
          <div className="contact__submit">
            <button type="submit" className="btn btn--primary" disabled={state.submitting}>
              {state.submitting ? "Sending…" : "Send message"}
            </button>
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
