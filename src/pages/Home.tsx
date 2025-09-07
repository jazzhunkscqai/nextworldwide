import React, { useState, useEffect } from 'react';
import { Fade } from 'react-awesome-reveal';
import axios from 'axios';
import { Link } from 'react-router-dom';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
}

const Home: React.FC = () => {
  const [latestJobs, setLatestJobs] = useState<Job[]>([]);

  useEffect(() => {
    axios.get('http://localhost:3001/api/jobs/latest').then((response) => {
      setLatestJobs(response.data);
    });
  }, []);
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-blue-600 text-white text-center py-20">
        <h1 className="text-5xl font-bold mb-4">Welcome to Next World</h1>
        <p className="text-xl">Your future starts here. We provide global placements and admission services.</p>
      </section>

      {/* Services Overview */}
      <Fade>
        <section className="py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4">Placement Services</h3>
                <p className="text-gray-600">We offer comprehensive placement services for professionals and students across various industries and countries.</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <h3 className="text-2xl font-bold mb-4">Admission Services</h3>
                <p className="text-gray-600">We provide expert guidance and assistance for admissions to top universities in India and abroad.</p>
              </div>
            </div>
          </div>
        </section>
      </Fade>

      {/* Testimonials */}
      <Fade>
        <section className="bg-gray-100 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">What Our Clients Say</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-lg shadow-md">
                <p className="text-gray-600 mb-4">"Next World helped me land my dream job in just a few weeks. Their team is incredibly supportive and professional."</p>
                <p className="font-bold">- John Doe</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <p className="text-gray-600 mb-4">"I got admission into my desired university thanks to Next World's guidance. I couldn't have done it without them."</p>
                <p className="font-bold">- Jane Smith</p>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-md">
                <p className="text-gray-600 mb-4">"The best consulting firm I have ever worked with. Highly recommended!"</p>
                <p className="font-bold">- Samuel Green</p>
              </div>
            </div>
          </div>
        </section>
      </Fade>

      {/* CTA */}
      <Fade>
        <section className="py-20 text-center">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Ready to take the next step?</h2>
            <p className="text-gray-600 mb-8">Contact us today to learn more about how we can help you achieve your goals.</p>
            <Link to="/contact" className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold hover:bg-blue-700">Contact Us</Link>
          </div>
        </section>
      </Fade>
    </div>
  );
};

export default Home;
