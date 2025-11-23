import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Experience from './components/Experience';
import Education from './components/Education';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Education/>
      <Projects />
      <Experience/>
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;