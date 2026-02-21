import Hero from "../components/Hero.jsx";
import Stats from "../components/Stats.jsx";
import Projects from "../components/Projects.jsx";
import Services from "../components/Services.jsx";
import About from "../components/About.jsx";
import Footer from "../components/Footer.jsx";

export default function PublicHome() {
  return (
    <>
      <Hero />
      <Stats />
      <Projects />
      <Services />
      <About />
      <Footer />
    </>
  );
}
