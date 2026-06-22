import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Story from './components/sections/Story';
import Achievements from './components/sections/Achievements';
import Projects from './components/sections/Projects';
import CaseStudies from './components/sections/CaseStudies';
import Skills from './components/sections/Skills';
import Timeline from './components/sections/Timeline';
import AIChat from './components/sections/AIChat';
import Contact from './components/sections/Contact';

function App() {
  return (
    <div className="relative min-h-screen bg-bg-primary text-text-primary overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Achievements />
        <Projects />
        <CaseStudies />
        <Skills />
        <Timeline />
        <AIChat />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
