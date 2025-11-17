import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-6 text-center text-slate-dark text-sm font-mono border-t border-lightest-navy/20 mt-24">
      <div>
        <p>Designed & Built by a World-Class AI Engineer</p>
        <p>&copy; {new Date().getFullYear()} SkyPatrol. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;