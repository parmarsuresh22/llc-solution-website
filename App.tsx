
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-900 text-slate-200 font-sans antialiased">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_800px_at_100%_200px,#00b4d822,transparent)] -z-0"></div>
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_800px_at_0%_80%,#03045e55,transparent)] -z-0"></div>
      
      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <Services />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
