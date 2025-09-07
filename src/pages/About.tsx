import React from 'react';
import { Fade } from 'react-awesome-reveal';

const About: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">About Us</h1>
      <Fade>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 mb-4">
            Next World was founded with a simple mission: to connect talent with opportunity, and students with their dream education. We believe that everyone deserves the chance to reach their full potential, and we are here to make that happen.
          </p>
          <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-600">
            Our mission is to provide world-class placement and admission services that are accessible, affordable, and effective. We are committed to helping our clients achieve their goals and build a better future for themselves and their families.
          </p>
        </div>
        <div>
          <img src="https://via.placeholder.com/500" alt="Our Team" className="rounded-lg shadow-md" />
        </div>
      </div>
      </Fade>
      <Fade>
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Our Team</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <img src="https://via.placeholder.com/150" alt="Team Member" className="rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-bold">John Doe</h3>
            <p className="text-gray-600">CEO & Founder</p>
          </div>
          <div className="text-center">
            <img src="https://via.placeholder.com/150" alt="Team Member" className="rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-bold">Jane Smith</h3>
            <p className="text-gray-600">Head of Placements</p>
          </div>
          <div className="text-center">
            <img src="https://via.placeholder.com/150" alt="Team Member" className="rounded-full mx-auto mb-4" />
            <h3 className="text-xl font-bold">Samuel Green</h3>
            <p className="text-gray-600">Head of Admissions</p>
          </div>
        </div>
      </div>
      </Fade>
    </div>
  );
};

export default About;
