import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom'; // ✅ import Link

function Header() {
  const [isFeaturesOpen, setIsFeaturesOpen] = useState(false);
  const featuresRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (featuresRef.current && !featuresRef.current.contains(event.target)) {
        setIsFeaturesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-white text-2xl font-bold">
          CAREVISION.AI
        </Link>

        <nav className="hidden lg:flex space-x-8 text-white font-medium">
          <Link to="/" className="hover:text-blue-200 transition">Home</Link>
           {/* <Link to="/http://localhost:8502" className="hover:text-blue-200 transition">ImageAnalyser</Link>
           <Link to="/http://localhost:8503"className="hover:text-blue-200 transition">Healthcare-chatbox</Link>
           <Link to="/http://localhost:8501" className="hover:text-blue-200 transition">Mediverse</Link> */}
          <Link to="/about" className="hover:text-blue-200 transition">About</Link>

          <div
            ref={featuresRef}
            className="relative inline-block"
          >
            <button
              type="button"
              className="cursor-pointer inline-flex items-center text-white hover:text-blue-200 transition"
              aria-haspopup="menu"
              aria-expanded={isFeaturesOpen}
              onClick={() => setIsFeaturesOpen((v) => !v)}
            >
              Features
            </button>

            {/* Dropdown menu */}
            <div className={`absolute left-0 mt-2 ${isFeaturesOpen ? 'block' : 'hidden'} z-10 bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700`}>
              <ul className="py-2 text-sm text-gray-700 dark:text-gray-200">
                <li>
                  <a href="http://localhost:8502" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => setIsFeaturesOpen(false)}>
                Image Analyser
                  </a>
                </li>
                <li>
                  <a href="http://localhost:8503" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => setIsFeaturesOpen(false)}>
                Healthcare-chatbox
                  </a>
                </li>
                <li>
                  <a href="http://localhost:8501" target="_blank" rel="noopener noreferrer" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white" onClick={() => setIsFeaturesOpen(false)}>
                Mediverse
                  </a>
                </li>
                {/* <li>
                  <Link to="/" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Settings</Link>
                </li>
                <li>
                  <Link to="#" className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">Sign out</Link>
                </li> */}
              </ul>
            </div>
          </div>

          <Link to="/contact" className="hover:text-blue-200 transition">Contact Us</Link>
        </nav>

        {/* Mobile menu button */}
        <button className="lg:hidden text-white focus:outline-none">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header;
