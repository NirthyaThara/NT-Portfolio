import { useEffect } from 'react';
import Home from './components/Home.jsx';
import ClickSpark from "./designs/ClickSpark.jsx";
import Skills from './components/Skills.jsx';
import Journey from './components/Journey.jsx';
import Projects from './components/Projects.jsx';
import Contact from './components/Contact.jsx';

import './index.css';


function App() {

  // Scroll-driven reveal animation observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-white bg-grid min-h-screen">
      <ClickSpark />
      <Home />

      {/* Skills section heading */}
      <div id="skills" className="flex items-center justify-center py-8 sm:py-12 mb-8 sm:mb-16">
        <div className="flex items-center gap-4 sm:gap-6">
          <div className="w-12 sm:w-20 h-px bg-black/15"></div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-light text-center text-black tracking-tight">
            Skills
          </h1>
          <div className="w-12 sm:w-20 h-px bg-black/15"></div>
        </div>
      </div>

      <Skills />
      <Journey />
      <Projects />
      <Contact />

    </div>
  )
}

export default App;
