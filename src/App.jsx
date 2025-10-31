import Navbar from "./components/Navbar";
import Home from "./pages/Home"
import Resume from "./pages/Resume";
import Experience from "./pages/Experience";
import Portofolio from "./pages/Portofolio";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="overflow-x-hidden scroll-smooth">
      <Navbar />

      <section id="home">
        <Home />
      </section>

      <section id="resume">
        <Resume />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="portofolio">
        <Portofolio />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </div>
  );
}

export default App;
