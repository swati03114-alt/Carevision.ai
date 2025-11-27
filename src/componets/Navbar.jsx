import React from 'react';
import { FaSearch } from 'react-icons/fa';

function Navbar() {
  return (
    <header className="bg-[#1c7a62] py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-white text-xl font-bold tracking-wide">
          ORTHOC
        </div>

        {/* Navigation Links */}
        <nav className="flex space-x-8 text-white font-medium">
          <a href="#" className="hover:underline">HOME</a>
          <a href="#" className="hover:underline">ABOUT</a>
          <a href="#" className="hover:underline">DEPARTMENTS</a>
          <a href="#" className="hover:underline">CONTACT US</a>
        </nav>

        {/* Search Icon */}
        <div className="text-white text-lg">
          <FaSearch />
        </div>
      </div>
    </header>
  );
}

export default Navbar;
