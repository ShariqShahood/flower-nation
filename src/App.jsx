import React, { useState } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import MobileMenu from './components/MobileMenu';
import { FaPhone, FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSlider />
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />


      {/* Footer */}
      <footer className="bg-black text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <div className="text-2xl font-bold mb-4">SALT&Gorges</div>
              <p className="text-gray-400">Premium hand-picked flowers delivered with care across London and UK.</p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">All Flowers</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Birthday Collection</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Luxury Bouquets</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Same Day Delivery</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-400 hover:text-white transition">Delivery Information</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">FAQs</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Contact Us</a></li>
                <li><a href="#" className="text-gray-400 hover:text-white transition">Privacy Policy</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Connect With Us</h3>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition">
                  <FaInstagram />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition">
                  <FaFacebook />
                </a>
                <a href="#" className="bg-gray-800 hover:bg-gray-700 w-10 h-10 rounded-full flex items-center justify-center transition">
                  <FaWhatsapp />
                </a>
              </div>
              <div className="flex items-center text-gray-400">
                <FaPhone className="mr-2" />
                <span>+44 20 7123 4567</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>© {new Date().getFullYear()} Flower Nation. All rights reserved.</p>
            <p className="text-sm mt-2">*Same day delivery available in London for orders placed before 2pm</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        <button className="bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition">
          <FaWhatsapp className="text-xl" />
        </button>
      </div>
    </div>
  );
}

export default App;