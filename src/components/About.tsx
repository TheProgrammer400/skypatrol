import React from 'react';

const About: React.FC = () => {
  return (
    <section className="py-24 animate-fade-in-up">
      <div className="flex items-center mb-8">
        <h2 className="text-3xl font-bold text-white whitespace-nowrap">
          <span className="text-brand-cyan font-mono mr-2">01.</span> About SkyPatrol
        </h2>
        <div className="w-full h-[1px] bg-lightest-navy ml-6"></div>
      </div>
      <div className="bg-light-navy/95 backdrop-blur-sm p-8 rounded-lg shadow-lg section-glow">
            <p>
              SkyPatrol is an innovative AI tool designed to streamline the analysis of aerial images for industries like construction, roofing, and real estate. Traditional methods of surveying and inspection are often time-consuming, costly, and can be prone to human error. SkyPatrol addresses these challenges by offering a rapid, automated solution.
            </p>
            <p>
              By simply uploading an aerial photograph, our system utilizes a powerful generative AI model to perform precise binary segmentation. This process accurately isolates rooftop areas from their surroundings, creating a clean, high-contrast mask. This data is invaluable for tasks such as calculating roof dimensions, assessing material needs, or monitoring project progress over time.
            </p>
            <p>
              Our mission is to provide an accessible, efficient, and reliable tool that empowers professionals to make data-driven decisions with confidence.
            </p>
      </div>
    </section>
  );
};

export default About;