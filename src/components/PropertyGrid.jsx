import React from 'react';

const properties = [
  {
    id: 1,
    title: "Masia Renovada",
    location: "Matadepera",
    image: "/masia_renovada.png",
    price: "Price upon request",
    details: "8 Beds | 6 Baths | 1,200 sqm"
  },
  {
    id: 2,
    title: "Finca de l'Obac",
    location: "Terrassa / Obac",
    image: "/finca_obac.png",
    price: "€ 4,500,000",
    details: "6 Beds | 5 Baths | 950 sqm"
  },
  {
    id: 3,
    title: "Torre Històrica",
    location: "Castellar del Vallès",
    image: "/torre_historica.png",
    price: "€ 3,800,000",
    details: "10 Beds | 8 Baths | 1,500 sqm"
  }
];

const PropertyGrid = () => {
  return (
    <section id="properties" className="py-32 px-6 md:px-16 bg-white max-w-screen-2xl mx-auto">
      <div className="mb-20 text-center md:text-left">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-6 tracking-wide">Featured Properties</h2>
        <p className="text-gray-500 font-sans tracking-widest uppercase text-sm">Curated Selection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {properties.map((prop) => (
          <div key={prop.id} className="group cursor-pointer">
            <div className="overflow-hidden aspect-[4/5] bg-soft-bg relative shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] transition-shadow duration-500">
               <img 
                 src={prop.image} 
                 alt={prop.title} 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
               />
               <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-colors duration-500"></div>
            </div>
            <div className="mt-8 text-center">
              <p className="text-xs uppercase tracking-[0.2em] text-olive-green mb-3">{prop.location}</p>
              <h3 className="text-3xl font-serif text-gray-900 mb-2">{prop.title}</h3>
              <p className="text-sm text-gray-500 font-sans mb-4">{prop.details}</p>
              <p className="font-sans text-sm tracking-widest text-gray-800">{prop.price}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PropertyGrid;
