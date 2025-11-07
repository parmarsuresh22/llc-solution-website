
import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800">
      <div className="container mx-auto px-6 py-6 text-center text-slate-500">
        <p>&copy; {currentYear} LLC Solution. All Rights Reserved.</p>
      </div>
    </footer>
  );
};
