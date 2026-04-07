import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-40 px-6 md:px-16 bg-white w-full">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        <h2 className="text-4xl md:text-5xl font-serif text-gray-900 mb-10 text-center tracking-wide">
          Your Private Viewing Awaits
        </h2>
        <p className="font-sans text-gray-500 mb-20 text-center max-w-xl font-light">
          Discretion and excellence are the pillars of our service. Contact our luxury specialists to arrange an exclusive tour of your preferred estates.
        </p>

        <form className="w-full space-y-12" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col md:flex-row gap-12">
            <div className="w-full">
              <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full border-b border-gray-300 py-4 px-2 focus:outline-none focus:border-olive-green bg-transparent font-sans placeholder-gray-400 text-gray-900 transition-colors"
              />
            </div>
            <div className="w-full">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full border-b border-gray-300 py-4 px-2 focus:outline-none focus:border-olive-green bg-transparent font-sans placeholder-gray-400 text-gray-900 transition-colors"
              />
            </div>
          </div>
          
          <div className="w-full">
             <textarea 
                placeholder="Message or Property of Interest" 
                rows="4"
                className="w-full border-b border-gray-300 py-4 px-2 focus:outline-none focus:border-olive-green bg-transparent font-sans placeholder-gray-400 text-gray-900 transition-colors resize-none"
              ></textarea>
          </div>

          <div className="flex justify-center mt-16 text-center">
            <button 
              type="submit" 
              className="bg-gray-900 text-white font-sans uppercase tracking-[0.2em] text-xs py-5 px-12 hover:bg-olive-green transition-colors duration-300 shadow-md"
            >
              Request Private Viewing
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default Contact;
