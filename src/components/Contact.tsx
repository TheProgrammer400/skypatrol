import React from 'react';

const Contact: React.FC = () => {
  return (
    <section className="py-24 animate-fade-in-up text-center max-w-2xl mx-auto">
      <div className="bg-light-navy/95 backdrop-blur-sm p-12 rounded-lg shadow-lg section-glow">
        <h2 className="text-2xl font-bold text-brand-cyan font-mono mb-4">
          04. What's Next?
        </h2>
        <h3 className="text-5xl font-bold text-white mb-6">
          Get In Touch
        </h3>
        <p className="text-slate-dark mb-10">
          Although SkyPatrol is currently a demonstration project, I'm always open to discussing new ideas, collaborations, or opportunities. Whether you have a question about the technology or want to explore potential applications, feel free to reach out.
        </p>
        <a
          href="mailto:shrey.b.tank@gmail.com"
          className="bg-transparent border border-brand-cyan text-brand-cyan font-medium py-3 px-8 rounded hover:bg-brand-cyan/10 transition-all duration-300 text-lg inline-block transform hover:-translate-y-1"
        >
          Say Hello
        </a>
      </div>
    </section>
  );
};

export default Contact;