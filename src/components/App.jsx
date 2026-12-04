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
      <div className="bg-glow" aria-hidden="true" />
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Work />
        <Skills />
        <Contact />
      </main>
      <footer className="footer container">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="link-arrow">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
