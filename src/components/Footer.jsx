import React from 'react';
import logo from '../assets/logo.webp';
import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <img className="h-10 w-10 rounded-lg brightness-110" src={logo} alt="Logo" />
            <span className="font-black text-2xl tracking-tighter text-orange-500">
              FOODIE
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Helping you find the best meals from your favorite local restaurants, 
            delivered straight to your door with love.
          </p>
        </div>

       
        <div>
          <h4 className="font-bold text-lg mb-6">Company</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to="/about" className="hover:text-orange-500 transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Team</Link></li>
            <li><Link to="/instamart" className="hover:text-orange-500 transition-colors">Instamart</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Careers</Link></li>
          </ul>
        </div>

      
        <div>
          <h4 className="font-bold text-lg mb-6">Contact Us</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Help & Support</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Partner with us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500 transition-colors">Ride with us</Link></li>
          </ul>
        </div>

        
        <div>
          <h4 className="font-bold text-lg mb-6">Available in</h4>
          <ul className="space-y-4 text-gray-400 text-sm">
            <li>New Delhi</li>
            <li>Mumbai</li>
            <li>Bangalore</li>
            <li>Hyderabad</li>
          </ul>
        </div>
      </div>


      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-xs">
          © {currentYear} Foodie Technologies Pvt. Ltd. All rights reserved.
        </p>
        
        <div className="flex gap-6">
          <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 2H3.55C2.69 2 2 2.69 2 3.55v16.9C2 21.31 2.69 22 3.55 22h16.9c.86 0 1.55-.69 1.55-1.55V3.55C22 2.69 21.31 2 20.45 2ZM7.93 18.75H4.98V9.2h2.95v9.55ZM6.45 7.9a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.3 10.85h-2.94V14.1c0-1.11-.02-2.53-1.54-2.53-1.55 0-1.79 1.2-1.79 2.45v4.73H9.54V9.2h2.82v1.31h.04c.39-.74 1.35-1.52 2.78-1.52 2.97 0 3.52 1.96 3.52 4.5v5.26Z"/></svg>
          </a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
          </a>
          <a href="https://x.com/" target="_blank" rel="noreferrer" aria-label="X (Twitter)" className="text-gray-400 hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.25l-4.9-6.4L6.36 22H3.24l7.24-8.28L2.8 2h6.41l4.43 5.86L18.9 2Zm-1.1 18h1.73L7.37 3.89H5.51L17.8 20Z"/></svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;