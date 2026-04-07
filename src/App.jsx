import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PropertyGrid from './components/PropertyGrid';
import Region from './components/Region';
import Contact from './components/Contact';

function App() {
  return (
    <div className="w-full min-h-screen bg-white">
      <Navbar />
      <Hero />
      <main>
        <PropertyGrid />
        <Region />
        <Contact />
      </main>
      <footer className="w-full py-12 text-center text-gray-400 border-t border-gray-100 font-sans text-xs tracking-widest uppercase bg-white">
        © {new Date().getFullYear()} L'Heretat Vallès. All Rights Reserved.
      </footer>
    </div>
  );
}

export default App;
