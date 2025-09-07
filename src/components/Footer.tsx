import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">Next World</h3>
            <p className="text-gray-400">Your global partner for placements and admissions.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-blue-400">Home</a></li>
              <li><a href="/about" className="hover:text-blue-400">About Us</a></li>
              <li><a href="/placements" className="hover:text-blue-400">Placements</a></li>
              <li><a href="/admissions" className="hover:text-blue-400">Admissions</a></li>
              <li><a href="/jobs" className="hover:text-blue-400">Jobs</a></li>
              <li><a href="/contact" className="hover:text-blue-400">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Contact Us</h3>
            <p className="text-gray-400">123 Main Street, Anytown, USA</p>
            <p className="text-gray-400">info@nextworld.com</p>
            <p className="text-gray-400">+1 234 567 890</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-gray-500">
          <p>&copy; 2025 Next World. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
