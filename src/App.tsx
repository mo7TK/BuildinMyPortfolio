import { navigationItems } from "./data/data-portfolio";
import SiteLayout from "./layout/SiteLayout";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Skills from "./components/sections/Skills";
import Projects from "./components/sections/Projects";
import CVSection from "./components/sections/CVSection";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import GitHub from "./components/sections/GitHub";
import Contact from "./components/sections/Contact";
import { cvConfig } from "./data/data-portfolio";
import "./App.css";

function App() {
  return (
    <SiteLayout navigationItems={navigationItems}>
      <Hero />

      <div className="section-grid">
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <GitHub />
        <CVSection config={cvConfig} />
        <Contact />
      </div>

      <footer className="site-footer">
        <span>© 2026 Mohammed El Mimoune Trad Khodja</span>
        <a href="#top">Back to top</a>
      </footer>
    </SiteLayout>
  );
}

export default App;
