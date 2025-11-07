
import React from 'react';

export const CTA: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-24 animate-fade-in-up" style={{ animationDelay: '600ms', opacity: 0 }}>
      <div className="container mx-auto px-6">
        <div className="bg-gradient-to-r from-brand-dark via-slate-800 to-brand-dark border border-slate-700 rounded-2xl text-center py-12 px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to save hours of manual work?
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto mb-8">
            Let us handle the complexity of communication so you can focus on what truly matters. Get in touch today for a personalized solution.
          </p>
          <a
            href="https://wa.me/?text=Hello!%20I'm%20interested%20in%20your%20Automation%20and%20Digital%20Solutions."
            target="_blank"
            rel="noopener noreferrer"
            className="bg-brand-blue hover:bg-sky-500 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105 inline-block"
          >
            Start on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};
