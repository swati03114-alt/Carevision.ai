import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="text-white py-12 px-4" style={{ backgroundColor: '#188067' }}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
        
        <div>
          <h4 className="text-lg font-semibold mb-4">Reach at..</h4>
          <a href="https://maps.google.com/maps?q=Bagalkot" target="_blank" rel="noopener noreferrer" className="flex items-center mb-2 hover:underline"><FaMapMarkerAlt className="mr-2" /> Bagalkot, Karnataka</a>
          <a href="tel:+919353514469" className="flex items-center mb-2 hover:underline"><FaPhoneAlt className="mr-2" /> Call +91 9353514469</a>
          <a href="mailto:swati03114@gmail.com" className="flex items-center mb-2 hover:underline"><FaEnvelope className="mr-2" /> swati03114@gmail.com</a>
          <div className="flex space-x-4 mt-4 text-xl">
            <a href="#" aria-label="Facebook" className="hover:opacity-80"><FaFacebookF /></a>
            <a href="#" aria-label="Twitter" className="hover:opacity-80"><FaTwitter /></a>
            <a href="#" aria-label="LinkedIn" className="hover:opacity-80"><FaLinkedinIn /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4">About</h4>
          <p>
            CareVision.ai is an AI-powered healthcare platform combining advanced machine learning with clinical expertise to assist healthcare professionals, empower patients, and optimize hospital operations for better outcomes.
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold mb-4">Newsletter</h4>
          <input
            type="email"
            placeholder="Enter email"
            className="w-full px-4 py-2 text-black rounded mb-4"
          />
          <button className="w-full bg-[#62d2a2] text-white py-2 rounded border-black hover:bg-[#1c5245]">
            Subscribe
          </button>
        </div>
      </div>

      <div className="text-center text-sm text-gray-300 mt-8">
        © 2025 All Rights Reserved By Free Html Templates <br />
        <span className="text-xs">© Distributed By ThemeWagon</span>
      </div>
    </footer>
  );
}

export default Footer;
