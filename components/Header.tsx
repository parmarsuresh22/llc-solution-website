
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-slate-900/60 border-b border-slate-700/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">
          <span className="text-brand-blue">LLC</span> Solution
        </h1>
        <nav>
          <a
            href="#contact"
            className="bg-brand-blue hover:bg-sky-500 text-white font-bold py-2 px-6 rounded-full transition duration-300 ease-in-out transform hover:scale-105"
          >
            Contact Us
          </a>
        </nav>
      </div>
    </header>
  );
};
