import React from 'react';

const Region = () => {
  return (
    <section id="region" className="py-32 px-6 bg-soft-bg mt-16 w-full relative">
      <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16">
        <div className="w-full md:w-1/2 pe-0 md:pe-12 relative z-10">
           <h2 className="text-4xl md:text-6xl font-serif text-gray-900 mb-8 leading-tight">
             The Lifestyle of <br /> Vallès Occidental
           </h2>
           <p className="font-sans text-gray-600 leading-relaxed mb-8 font-light text-lg">
             Embrace the perfect balance between absolute privacy and worldly connectivity. Nestled at the foot of the Sant Llorenç del Munt i l'Obac Natural Park, our properties offer an authentic communion with nature.
           </p>
           <p className="font-sans text-gray-600 leading-relaxed mb-10 font-light text-lg">
             Breathe in the oak-scented air, enjoy the expanse of your private estate, all while being a mere thirty-minute drive from the vibrant heart of Barcelona.
           </p>
           <button className="uppercase font-sans tracking-widest text-xs font-semibold pb-2 border-b border-olive-green text-olive-green hover:text-oak hover:border-oak transition-colors duration-300">
             Discover the Region
           </button>
        </div>
        
        <div className="w-full md:w-1/2 aspect-square relative z-0">
          {/* A large decorative element mimicking an elegant minimal architectural form or negative space */}
          <div className="absolute inset-0 bg-white shadow-xl transform translate-x-4 translate-y-4"></div>
          <div className="absolute inset-0 bg-earth-grey">
             <img src="/finca_obac.png" alt="Region Lifestyle" className="w-full h-full object-cover opacity-80 mix-blend-multiply grayscale hover:grayscale-0 transition-all duration-1000" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Region;
