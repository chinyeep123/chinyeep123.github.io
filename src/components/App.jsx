import { useTheme, useReveal } from "../hooks";
import { profile } from "../data/profile";
import Nav from "./Nav";
import Hero from "./Hero";
import About from "./About";
import Experience from "./Experience";
import Work from "./Work";
import Skills from "./Skills";
import Contact from "./Contact";
import "../styles.css";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  useReveal();

  return (
    <>
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <div className="band-dark closing-band">
          <Contact />
          <footer className="footer container">
            <p className="footer__brand">
              PW<span className="accent">.</span>
            </p>
            <p>
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
            <a href="#top" className="link-arrow">
              Back to top ↑
            </a>
          </footer>
        </div>
      </main>
    </>
  );
}
