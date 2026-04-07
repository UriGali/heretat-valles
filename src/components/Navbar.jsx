import React from 'react';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 py-6 px-10 flex justify-between items-center text-white mix-blend-difference">
      <div className="font-serif text-2xl tracking-widest uppercase">
        L'Heretat
      </div>
      <div className="hidden md:flex space-x-12 font-sans text-sm tracking-widest uppercase items-center">
        <a href="#properties" className="hover:text-gray-300 transition-colors">Properties</a>
        <a href="#region" className="hover:text-gray-300 transition-colors">The Region</a>
        <a href="#contact" className="hover:text-gray-300 transition-colors">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
