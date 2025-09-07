import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Placements: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">Placement Services</h1>
      <p className="text-center text-gray-600 mb-12">We offer global job assistance to professionals and students in various industries.</p>

      <Fade>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h2 className="text-2xl font-bold mb-4">Industries We Serve</h2>
          <ul className="list-disc list-inside text-gray-600 space-y-2">
            <li>Information Technology</li>
            <li>Healthcare</li>
            <li>Finance</li>
            <li>Engineering</li>
            <li>Education</li>
            <li>And many more...</li>
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Process</h2>
          <ol className="list-decimal list-inside text-gray-600 space-y-2">
            <li>Profile Evaluation</li>
            <li>Resume Building</li>
            <li>Interview Preparation</li>
            <li>Job Application Assistance</li>
            <li>Offer Negotiation</li>
          </ol>
        </div>
      </div>
      </Fade>

      <Fade>
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Success Cases</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">Software Engineer at Google</h3>
            <p className="text-gray-600">"Next World's guidance was invaluable in my job search. I couldn't have landed this role without them."</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">Nurse at a London Hospital</h3>
            <p className="text-gray-600">"The team at Next World made the entire process of finding a job abroad seamless and stress-free."</p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h3 className="text-xl font-bold mb-2">Marketing Manager in Dubai</h3>
            <p className="text-gray-600">"I highly recommend Next World to anyone looking for a career change. They are true professionals."</p>
          </div>
        </div>
      </div>
      </Fade>
    </div>
  );
};

export default Placements;
