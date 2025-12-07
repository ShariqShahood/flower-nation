import React, { useState, useEffect, useRef } from 'react';
import {
  FaUser, FaShoppingBag, FaSearch, FaBars, FaInstagram, FaFacebook, FaPinterest,
  FaEnvelope, FaLinkedin, FaMapMarkerAlt, FaQuestionCircle, FaTimes, FaTruck,
  FaPhoneAlt,
  FaShoppingCart,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';

// Placeholder for the custom 'Flower Station' logo (Image d2, d3)
const FlowerStationLogo = () => (
  <div className="w-10 h-10 bg-pink-100 rounded-full flex items-center justify-center border border-pink-300">
    <span className="text-pink-600 text-xs font-bold text-center leading-none">FLOWER<br />STATION</span>
  </div>
);

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const scrollContainerRef = useRef(null);
  
  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // All 12 categories. Added emojis for the desktop link row (d1.PNG)
  const categories = [
    { name: 'Flowers', icon: '' },
    { name: 'Trending', icon: '🔥' },
    { name: 'Christmas Trees', icon: '🎄' },
    { name: 'Gifts', icon: '🎁' },
    { name: 'Sale', icon: '✨' },
    { name: 'Luxury', icon: '' },
    { name: 'LetterBox Flowers', icon: '' },
    { name: 'Plants', icon: '' },
    { name: 'Gift Card', icon: '🌸' },
    { name: 'Funeral', icon: '' },
    { name: 'Wedding & Events', icon: '' },
    { name: 'School', icon: '' }
  ];

  const mobileCategories = [
    { name: 'All Flowers', image: '/s1.jpg' },
    { name: 'Birthday', image: '/s2.jpg' },
    { name: 'Virtues Flowers', image: '/s3.jpg' },
    { name: 'Luxury', image: '/s4.jpg' },
    { name: 'Letter Box', image: '/s5.jpg' },
    { name: 'Funeral', image: '/s6.jpg' },
    { name: 'Gifts', image: '/s7.jpg' },
    { name: 'Wedding & Events', image: '/s8.jpg' },
    { name: 'School', image: '/s9.jpg' },
    { name: 'Christmas Tree', image: '/s10.jpg' },
    { name: 'Sale', image: '/s11.jpg' },
    { name: 'Trending', image: '/s12.jpg' }
  ];

  // Check scroll position for arrow visibility
  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  // Scroll functions
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -300, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 300, behavior: 'smooth' });
    }
  };

  // Initialize scroll position check
  useEffect(() => {
    checkScrollPosition();
    
    const handleResize = () => {
      checkScrollPosition();
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {/* 1. Top Bar */}
      <div className="bg-white text-gray-700 text-sm border-b border-gray-200">
        {/* Top-Most Row (Only visible on Desktop/Large screens: Image d1 top) */}
        <div className="hidden lg:block border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
            {/* Left: Social Icons */}
            <div className="flex items-center space-x-3">
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="Facebook"><FaFacebook /></a>
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="Pinterest"><FaPinterest /></a>
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="Call"><FaPhoneAlt /></a>
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="#" className="hover:text-gray-600 transition-colors" aria-label="Email"><FaEnvelope /></a>
            </div>

            {/* Center: Announcement Text */}
            <div className="font-medium text-center flex-shrink-0 text-gray-500">
              We deliver the same day in London, even on Sundays
            </div>

            {/* Right: Quick links */}
            <div className="flex items-center space-x-2">
              <a href="#" className="hover:underline whitespace-nowrap">Delivery</a>
              <span>|</span>
              <a href="#" className="hover:underline whitespace-nowrap">Find A Store</a>
              <span>|</span>
              <a href="#" className="hover:underline whitespace-nowrap">FAQs</a>
              <span>|</span>
              <a href="#" className="hover:underline whitespace-nowrap">Sign in</a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Header Navigation */}
      <header className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          {/* Desktop Logo/Search/Cart and Categories Combined (Image d1) */}
          <div className="hidden lg:block py-4">
            <div className="flex items-center justify-between">
              {/* Left Side: All 12 Categories */}
              <div className="flex items-center space-x-2 max-w-3xl">
                {categories.map((category, index) => (
                  <a
                    key={index}
                    href="#"
                    className="text-sm font-medium text-gray-600 hover:text-pink-600 transition-colors whitespace-nowrap px-2 py-1 hover:scale-105 transform duration-200"
                  >
                    {category.name} {category.icon}
                  </a>
                ))}
              </div>

              {/* Right Side: Cart and Search */}
              <div className="flex items-center space-x-4 flex-shrink-0">
                {/* Cart Icon */}
                <a href="#" className="relative p-2 hover:text-pink-600 text-black transition-colors group" aria-label="Shopping Cart">
                  <FaShoppingCart className="text-2xl group-hover:scale-110 transition-transform duration-200" />
                  {/* Cart count badge */}
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-black rounded-full group-hover:bg-pink-600 transition-colors duration-200">0</span>
                </a>
                {/* Search Icon */}
                <button className="p-2 hover:text-pink-600 transition-colors group" aria-label="Search">
                  <FaSearch className="text-lg text-gray-600 group-hover:scale-110 transition-transform duration-200" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile & iPad Layout */}
          <div className="lg:hidden">
            {/* Mobile Top Row */}
            <div className="flex items-center justify-between py-4">
              {/* Left: Hamburger & User */}
              <div className="flex items-center">
                <button
                  className="p-2 hover:text-pink-600 transition-colors group"
                  aria-label="Menu"
                  onClick={toggleMobileMenu}
                >
                  <FaBars className="text-xl group-hover:scale-110 transition-transform duration-200" />
                </button>
                <a href="#" className="p-2 ml-2 hover:text-pink-600 transition-colors group" aria-label="Account">
                  <FaUser className="text-lg text-gray-700 group-hover:scale-110 transition-transform duration-200" />
                </a>
              </div>

              {/* Center: Logo */}
              <div className="flex-grow flex justify-center">
                <FlowerStationLogo />
              </div>

              {/* Right: Cart & Search */}
              <div className="flex items-center space-x-2">
                <a href="#" className="relative p-2 hover:text-pink-600 transition-colors group" aria-label="Shopping Cart">
                  <FaShoppingBag className="text-2xl md:text-xl group-hover:scale-110 transition-transform duration-200" />
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-0.5 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-black rounded-full group-hover:bg-pink-600 transition-colors duration-200">0</span>
                </a>
                <button className="p-2 hover:text-pink-600 transition-colors group" aria-label="Search">
                  <FaSearch className="text-lg text-gray-600 group-hover:scale-110 transition-transform duration-200" />
                </button>
              </div>
            </div>

            {/* Enhanced Mobile/iPad Categories Scroll with Arrows */}
            <div className="border-t border-gray-200 pt-4 pb-4 relative group">
              {/* Left Arrow */}
              {showLeftArrow && (
                <button
                  onClick={scrollLeft}
                  className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white border border-gray-300 rounded-full p-2 shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:shadow-xl"
                  aria-label="Scroll left"
                >
                  <FaChevronLeft className="text-gray-700" />
                </button>
              )}

              {/* Scroll Container with Gradient Edges */}
              <div 
                ref={scrollContainerRef}
                onScroll={checkScrollPosition}
                className="flex space-x-4 md:space-x-6 overflow-x-auto px-4 pb-2 scrollbar-hide scroll-smooth relative"
                style={{
                  scrollBehavior: 'smooth',
                  WebkitOverflowScrolling: 'touch',
                }}
              >
                {/* Left Gradient Fade */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent pointer-events-none z-5"></div>
                
                {/* Categories */}
                {mobileCategories.map((category, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center space-y-2 min-w-[80px] flex-shrink-0 group/category"
                  >
                    <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-200 hover:border-pink-300 transition-all duration-300 cursor-pointer shadow-md hover:shadow-xl relative">
                      {/* Glow effect on hover */}
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-200/0 via-pink-100/0 to-pink-200/0 group-hover/category:from-pink-200/20 group-hover/category:via-pink-100/10 group-hover/category:to-pink-200/20 transition-all duration-500"></div>
                      <img
                        src={category.image}
                        alt={category.name}
                        className="w-full h-full object-cover group-hover/category:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700 text-center group-hover/category:text-pink-600 transition-colors duration-300">
                      {category.name}
                    </span>
                  </div>
                ))}
                
                {/* Right Gradient Fade */}
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent pointer-events-none z-5"></div>
              </div>

              {/* Right Arrow */}
              {showRightArrow && (
                <button
                  onClick={scrollRight}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white/90 hover:bg-white border border-gray-300 rounded-full p-2 shadow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110 hover:shadow-xl"
                  aria-label="Scroll right"
                >
                  <FaChevronRight className="text-gray-700" />
                </button>
              )}

              {/* Scroll Indicator Dots */}
              <div className="flex justify-center space-x-1 mt-3">
                {[1, 2, 3].map((dot) => (
                  <div
                    key={dot}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                      dot === 1 
                        ? 'bg-pink-500 w-4' 
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white shadow-xl animate-slideIn">
          <div className="container mx-auto px-4 py-6">
            {/* Mobile Menu Header */}
            <div className="flex justify-between items-center mb-6 border-b pb-4">
              <h2 className="text-xl font-bold">Menu</h2>
              <button
                onClick={toggleMobileMenu}
                className="p-2 text-2xl hover:text-pink-600 transition-colors hover:scale-110 duration-200"
                aria-label="Close menu"
              >
                <FaTimes />
              </button>
            </div>

            {/* Categories List with Animation */}
            <div className="flex flex-col space-y-3">
              {categories.map((category, index) => (
                <a
                  key={index}
                  href="#"
                  className="p-3 border-b border-gray-100 hover:bg-pink-50 hover:text-pink-600 transition-all duration-300 text-base font-medium hover:pl-5 hover:shadow-sm"
                  onClick={toggleMobileMenu}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {category.name} {category.icon}
                </a>
              ))}
              <div className="h-4"></div>
              <a href="#" className="text-sm font-medium text-gray-600 p-3 hover:bg-pink-50 hover:text-pink-600 transition-all duration-300 flex items-center hover:pl-5"><FaMapMarkerAlt className="mr-2" /> Find A Store</a>
              <a href="#" className="text-sm font-medium text-gray-600 p-3 hover:bg-pink-50 hover:text-pink-600 transition-all duration-300 flex items-center hover:pl-5"><FaQuestionCircle className="mr-2" /> FAQs</a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;