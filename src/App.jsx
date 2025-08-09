import { useState } from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

import Home from './pages/Home';
import About from './pages/About';

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <nav className="mb-6">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold">My Portfolio</div>

          {/* Hamburger button - visible on mobile */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>

          {/* Menu - hidden on mobile, visible on md+ */}
          <div className="hidden md:flex space-x-6">
            <Link to="/" className="text-blue-600 hover:underline">Home</Link>
            <Link to="/about" className="text-blue-600 hover:underline">About</Link>
            <a href="mailto:joshualhatchard@gmail.com" className="text-blue-600 hover:underline">Contact</a>
          </div>
        </div>

        {/* Mobile menu - visible when open */}
        {isOpen && (
          <div className="flex flex-col mt-4 space-y-2 md:hidden">
            <Link to="/" className="text-blue-600 hover:underline" onClick={() => setIsOpen(false)}>Home</Link>
            <Link to="/about" className="text-blue-600 hover:underline" onClick={() => setIsOpen(false)}>About</Link>
            <a href="mailto:joshualhatchard@gmail.com" className="text-blue-600 hover:underline" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        )}
      </nav>

      {/* Routes for your pages */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}
