import "./App.css";
import AmbientBackground from "./components/AmbientBackground";
import Nav from "./components/Nav";
import Landing from "./components/Landing";
import Hero from "./components/Hero";
import About from "./components/About";
import Resume from "./components/Resume";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import AlabasterBand from "./components/AlabasterBand";
import Footer from "./components/Footer";
import { useAccentCycle, useReveal } from "./lib/motion";

function App() {
  useAccentCycle();
  useReveal();

  return (
    <div className="app">
      <AmbientBackground />
      <Nav />
      <main>
        <Landing />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <AlabasterBand />
        <Resume />
      </main>
      <Footer />
    </div>
  );
}

export default App;
