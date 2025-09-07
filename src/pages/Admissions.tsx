import React, { useState } from 'react';
import { Fade } from 'react-awesome-reveal';

const Admissions: React.FC = () => {
  const [activeTab, setActiveTab] = useState('india');

  return (
    <div className="container mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-center mb-8">Admission Services</h1>
      <p className="text-center text-gray-600 mb-12">We provide admission help for universities in India and abroad.</p>

      <div className="flex justify-center mb-8">
        <button
          className={`px-6 py-2 font-bold rounded-l-lg ${activeTab === 'india' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setActiveTab('india')}
        >
          India
        </button>
        <button
          className={`px-6 py-2 font-bold rounded-r-lg ${activeTab === 'international' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}
          onClick={() => setActiveTab('international')}
        >
          International
        </button>
      </div>

      <Fade>
      <div>
        {activeTab === 'india' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Admissions in India</h2>
            <p className="text-gray-600">We provide comprehensive guidance for admissions to top universities and colleges across India. Our services include course selection, application assistance, and interview preparation.</p>
          </div>
        )}
        {activeTab === 'international' && (
          <div>
            <h2 className="text-2xl font-bold mb-4">International Admissions</h2>
            <p className="text-gray-600">Our team of experts will guide you through the entire process of applying to universities in countries like the USA, UK, Canada, Australia, and more. We help with everything from selecting the right university to visa assistance.</p>
          </div>
        )}
      </div>
      </Fade>
    </div>
  );
};

export default Admissions;
