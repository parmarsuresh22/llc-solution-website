
import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="py-24 md:py-32 animate-fade-in-up" style={{ animationDelay: '200ms', opacity: 0 }}>
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
          Automate Communication,
          <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-blue-500">
            Elevate Your Business
          </span>
        </h2>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-300 mb-8">
          Is communication stress slowing you down? We simplify it with powerful WhatsApp and AI tools, saving you hours of manual work every week.
        </p>
        <a
          href="#services"
          className="bg-gradient-to-r from-brand-blue to-sky-500 hover:from-sky-500 hover:to-brand-blue text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 ease-in-out transform hover:scale-105 shadow-lg shadow-sky-500/20"
        >
          Discover Our Solutions
        </a>
      </div>
    </section>
  );
};
