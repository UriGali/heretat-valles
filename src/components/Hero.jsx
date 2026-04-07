import React from 'react';

const Hero = () => {
  return (
    <section className="relative w-full h-screen overflow-hidden flex items-center justify-center bg-white px-4 md:px-12 py-12">
      <div className="relative w-full h-full p-4">
        {/* Large elegant image frame */}
        <div className="w-full h-full bg-earth-grey animate-fade-in flex items-center justify-center overflow-hidden">
             <img 
              src="/hero_masia.png" 
              alt="Masia" 
              className="w-full h-full object-cover opacity-90 scale-105 transform hover:scale-110 transition-transform duration-[10s]"
            />
        </div>
        {/* Text Overlay */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none animate-fade-in-up">
           <h1 className="text-5xl md:text-7xl lg:text-8xl text-white font-serif text-center drop-shadow-lg tracking-wide uppercase">
             Exclusivitat Rural <br/> 
             <span className="italic font-light lowercase text-4xl md:text-6xl text-gray-200">al Vallès</span>
           </h1>
        </div>
      </div>
    </section>
  );
};

export default Hero;
