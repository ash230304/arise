

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Work from './sections/Work';
import Contact from './sections/Contact';
import Scene from './canvas/Scene';

function App() {
  return (
    <div className="relative min-h-screen bg-background text-secondary font-sans selection:bg-primary selection:text-black">
      <Scene />

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Work />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
