import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold text-blue-600">
          <Link to="/">Next World</Link>
        </div>
        <nav className="hidden md:flex space-x-6">
          <Link to="/" className="text-gray-600 hover:text-blue-600">Home</Link>
          <Link to="/about" className="text-gray-600 hover:text-blue-600">About Us</Link>
          <Link to="/placements" className="text-gray-600 hover:text-blue-600">Placements</Link>
          <Link to="/admissions" className="text-gray-600 hover:text-blue-600">Admissions</Link>
          <Link to="/jobs" className="text-gray-600 hover:text-blue-600">Jobs</Link>
          <Link to="/contact" className="text-gray-600 hover:text-blue-600">Contact Us</Link>
        </nav>
        <div className="md:hidden">
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-600 hover:text-blue-600 focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
            </svg>
          </button>
        </div>
      </div>
      {isMenuOpen && (
        <nav className="md:hidden bg-white px-4 pb-4">
          <Link to="/" className="block py-2 text-gray-600 hover:text-blue-600">Home</Link>
          <Link to="/about" className="block py-2 text-gray-600 hover:text-blue-600">About Us</Link>
          <Link to="/placements" className="block py-2 text-gray-600 hover:text-blue-600">Placements</Link>
          <Link to="/admissions" className="block py-2 text-gray-600 hover:text-blue-600">Admissions</Link>
          <Link to="/jobs" className="block py-2 text-gray-600 hover:text-blue-600">Jobs</Link>
          <Link to="/contact" className="block py-2 text-gray-600 hover:text-blue-600">Contact Us</Link>
        </nav>
      )}
    </header>
  );
};

export default Header;
