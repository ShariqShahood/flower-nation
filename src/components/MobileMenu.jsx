import React, { useState } from 'react';
import { FaTimes, FaHome, FaShoppingBag, FaHeart, FaUser, FaCog, FaGlobe } from 'react-icons/fa';
import { categories } from '../data/sliderData';

const MobileMenu = ({ isOpen, onClose }) => {
  const [activeCategory, setActiveCategory] = useState(null);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Menu Panel */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl transform transition-transform duration-300">
        {/* Header */}
        <div className="p-6 border-b">
          <div className="flex justify-between items-center mb-6">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-700 to-pink-600 bg-clip-text text-transparent">
              SALT&Gorges
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
              <FaTimes className="text-xl text-gray-600" />
            </button>
          </div>

          {/* User Info */}
          <div className="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full flex items-center justify-center">
              <span className="text-white font-bold">SR</span>
            </div>
            <div>
              <div className="font-semibold">Samir Roy</div>
              <div className="text-sm text-gray-500">Delivery London & Next Day UK</div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <div className="p-4 overflow-y-auto h-[calc(100vh-200px)]">
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                  className="flex justify-between items-center w-full p-3 hover:bg-purple-50 rounded-lg transition"
                >
                  <span className="font-medium text-gray-700">{cat.name}</span>
                  <span className="text-sm text-gray-500">({cat.count})</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Account</h3>
            <div className="space-y-1">
              <a href="#" className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition">
                <FaUser className="text-gray-500 mr-3" />
                <span className="font-medium">My Account</span>
              </a>
              <a href="#" className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition">
                <FaShoppingBag className="text-gray-500 mr-3" />
                <span className="font-medium">Orders</span>
              </a>
              <a href="#" className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition">
                <FaHeart className="text-gray-500 mr-3" />
                <span className="font-medium">Wishlist</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-3">Settings</h3>
            <div className="space-y-1">
              <a href="#" className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition">
                <FaGlobe className="text-gray-500 mr-3" />
                <span className="font-medium">Language</span>
              </a>
              <a href="#" className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition">
                <FaCog className="text-gray-500 mr-3" />
                <span className="font-medium">Settings</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 p-6 border-t">
          <button className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-full font-semibold hover:opacity-90 transition">
            Sign In / Register
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;