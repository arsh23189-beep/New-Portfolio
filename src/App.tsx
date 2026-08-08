import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Services from "./components/Services";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Credentials from "./components/Credentials";
import Resume from "./components/Resume";
import Faq from "./components/Faq";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { useReveal, useScrolled, useScrollSpy, useCounter } from "./hooks";

export default function App() {
  useReveal();
  useScrolled();
  useScrollSpy();
  useCounter();

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Skills />
        <Services />
        <Work />
        <Experience />
        <Credentials />
        <Resume />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
