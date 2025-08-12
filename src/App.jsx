import { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

import Home from './pages/Home';
import About from './pages/About';
import Footer from './components/Footer';  // import footer

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-6 flex flex-col min-h-screen">
      <nav className="relative mb-6 bg-white p-4 rounded-lg shadow-sm z-50">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">My Portfolio</div>

          {/* Hamburger button - visible on mobile */}
          <button
            className="md:hidden text-2xl z-50"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-blue-600 hover:underline">Home</Link>
            <Link to="/about" className="text-blue-600 hover:underline">About</Link>
            <a href="mailto:joshualhatchard@gmail.com" className="text-blue-600 hover:underline">Contact</a>
          </div>
        </div>

        {/* Fullscreen overlay menu for mobile */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-75 flex flex-col justify-center items-center space-y-8 text-white text-2xl md:hidden z-40"
            onClick={() => setIsOpen(false)} // close menu if overlay clicked
          >
            <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
            <a href="mailto:joshualhatchard@gmail.com" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Main content grows to fill space */}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      {/* Footer at the bottom */}
      <Footer />
    </div>
  );
}
