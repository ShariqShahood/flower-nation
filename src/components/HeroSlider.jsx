// HeroSlider.js
import React, { useState, useEffect } from 'react';

// Data for the mock slides with custom colors - Using only one array
const slidesData = [
  {
    id: 1,
    title: 'Hand-Picked',
    subtitle: 'Flowers By Us',
    tagline: 'Perfect For You',
    buttonText: 'All Flowers',
    deliveryText: 'Order by 5pm for same day London* delivery or by 3pm for next day delivery UK*',
    leftPanelBg: 'bg-gradient-to-br from-[#FFF0C8] to-[#FFE8A0]',
    buttonBg: 'bg-gradient-to-r from-[#59670D] to-[#738312]',
    buttonHover: 'hover:from-[#6B7A1D] hover:to-[#85941F]',
    textColor: 'text-black',
    borderColor: 'border-[#E6D7A4]',
    tabs: ['AUTUMN', 'GIFTING', 'CHRISTMAS', 'SALE FLOWERS'],
    imageAlt: 'Bouquet of peach roses and berries',
    imageUrl: '/1.jpg'
  },
  {
    id: 2,
    title: 'Beautiful Gifts,',
    subtitle: 'Made With',
    tagline: 'Love',
    buttonText: 'All Flowers',
    deliveryText: 'Order by 5pm for same day London* delivery or by 3pm for next day delivery UK*',
    leftPanelBg: 'bg-gradient-to-br from-[#FFE4E6] to-[#FFD1D5]',
    buttonBg: 'bg-[#262626]',
    buttonHover: 'hover:bg-[#404040]',
    textColor: 'text-[#262626]',
    borderColor: 'border-[#FFE4E6]',
    tabs: ['AUTUMN', 'GIFTING', 'CHRISTMAS', 'SALE FLOWERS'],
    imageAlt: 'Gift collection',
    imageUrl: '/2.png'
  },
  {
    id: 3,
    title: 'Christmas',
    subtitle: 'Blooms, Made',
    tagline: 'For You',
    buttonText: 'All Flowers',
    deliveryText: 'Order by 3pm for same day London delivery or by 2pm for new day delivery UK',
    leftPanelBg: 'bg-[#26380F]',
    buttonBg: 'bg-[#3A5314]',
    buttonHover: 'hover:bg-[#4a6a1a]',
    textColor: 'text-[#FFFFFF]',
    borderColor: 'border-[#26380F]',
    tabs: ['AUTUMN', 'GIFTING', 'CHRISTMAS', 'SALE FLOWERS'],
    imageAlt: 'Christmas flowers',
    imageUrl: '/3.png'
  },
  {
    id: 4,
    title: 'Stunning',
    subtitle: 'Flowers At',
    tagline: 'Lower Prices',
    buttonText: 'All Flowers',
    deliveryText: 'Order by 5pm for same day London® delivery or by 3pm for next day delivery UK®.',
    leftPanelBg: 'bg-[#D25D35]',
    buttonBg: 'bg-gradient-to-r from-[#D97706] to-[#B91C1C]',
    buttonHover: 'hover:from-[#B45309] hover:to-[#7F1D1D]',
    textColor: 'text-[#FFFFFF]',
    borderColor: 'border-[#D25D35]',
    tabs: ['AUTUMN', 'GIFTING', 'CHRISTMAS', 'SALE FLOWERS'],
    imageAlt: 'Sale flowers',
    imageUrl: '/4.png'
  }
];

const FlowerStationLogo = () => (
  <div className="w-16 h-16 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center border-2 border-white/50 shadow-lg">
    <span className="text-[#2D3748] text-xs font-bold text-center leading-none p-1">FLOWER<br />STATION</span>
  </div>
);

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slide = slidesData[currentSlide];

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevIndex) => (prevIndex === slidesData.length - 1 ? 0 : prevIndex + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Manual jump function (for dot indicators)
  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <section className="max-w-9xl mx-auto overflow-hidden">
      {/* -------------------- DESKTOP & IPAD VIEW (Split Layout) -------------------- */}
      <div className="hidden md:flex h-[550px] shadow-2xl overflow-hidden">
        {/* 1. Left Promotional Panel (Solid Color Background) */}
        <div className={`w-full md:w-5/12 ${slide.leftPanelBg} ${slide.textColor} p-8 lg:p-16 flex flex-col justify-between relative`}>
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-16 -translate-y-16"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-24 translate-y-24"></div>

          {/* Top: Logo */}
          <div className="mb-8 relative z-10">
            <FlowerStationLogo />
          </div>

          {/* Center: Title and CTA */}
          <div className="flex-grow flex flex-col justify-center relative z-10">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold mb-8 leading-tight">
              {slide.title} {slide.subtitle && slide.subtitle} {slide.tagline && slide.tagline}
            </h1>
            <button className={`${slide.buttonBg} ${slide.buttonHover} text-white font-semibold py-4 px-8 w-full md:w-full text-lg transition-all duration-300 shadow-xl transform hover:scale-[1.02]`}>
              {slide.buttonText}
            </button>
          </div>

          {/* Bottom: Delivery Info */}
          <div className={`text-sm border-t ${slide.borderColor} pt-6 mt-8 relative z-10`}>
            <p className="font-medium text-center">
              {slide.deliveryText}
            </p>
          </div>
        </div>

        {/* 2. Right Image Panel (Slider) - UPDATED FOR BETTER TEXT VISIBILITY */}
        <div className="hidden md:block w-7/12 relative">
          {/* Image with DARKER gradient overlay for better text visibility */}
          <div className="relative w-full h-full">
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20 z-10"></div>
            <div className="absolute inset-0 bg-black/30 z-10"></div>
            <img
              src={slide.imageUrl}
              alt={slide.imageAlt}
              className="w-full h-full object-cover transition-all duration-700 opacity-80"
            />
          </div>

          {/* Overlay Navigation Tabs (bottom right) - IMPROVED VISIBILITY */}
          <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-end z-20">
            <div className="flex space-x-6 my-5 text-white text-sm font-semibold tracking-widest">
              {slide.tabs.map((tab, index) => (
                <div
                  key={index}
                  className={`cursor-pointer pb-2 px-3 py-1 backdrop-blur-sm transition-all duration-300 ${index === 3 ? 'border-b-4 border-white' : 'hover:border-b-4 border-white/50'
                    }`}
                >
                  {tab}
                </div>
              ))}
            </div>
          </div>

          {/* Dot Indicators - IMPROVED VISIBILITY */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
            {slidesData.map((_, index) => (
              <div
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${index === currentSlide ? 'bg-white w-8 shadow-lg' : 'bg-white/70 hover:bg-white/90 shadow-md'
                  }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* -------------------- MOBILE VIEW (Full Image Background) -------------------- */}
      <div className="md:hidden w-full relative h-screen">
        {/* Full Background Image */}
        <div className="absolute inset-0">
          <img
            src={slide.imageUrl}
            alt={slide.imageAlt}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full flex flex-col justify-between px-4 py-8">
          {/* Top Logo (Hidden on mobile if you want) */}
          <div className="text-center">
            <FlowerStationLogo />
          </div>

          {/* Main Content - Centered */}
          <div className="flex-1 flex flex-col justify-center items-center text-center px-4">
            {/* Title in multiple lines */}
            <div className="text-white mb-12">
              <h1 className="text-5xl font-bold leading-tight">
                {slide.title}
              </h1>
              {slide.subtitle && (
                <h2 className="text-4xl font-normal mt-4">
                  {slide.subtitle}
                </h2>
              )}
              {slide.tagline && (
                <h3 className="text-5xl font-bold mt-4">
                  {slide.tagline}
                </h3>
              )}
            </div>

            {/* Button */}
            <button className={`${slide.buttonBg} ${slide.buttonHover} text-white font-semibold py-4 px-8 w-full max-w-xs text-lg transition-all duration-300 shadow-xl transform hover:scale-[1.02] rounded-lg`}>
              {slide.buttonText}
            </button>

            {/* Delivery Info (Small text at bottom) */}
            <div className="mt-8">
              <p className="text-white text-sm font-medium bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg">
                {slide.deliveryText}
              </p>
            </div>
          </div>

          {/* Navigation Tabs (Bottom) - IMPROVED VISIBILITY */}
          <div className="pb-6">
            <div className="flex justify-center space-x-4 text-white text-sm font-semibold tracking-widest flex-wrap">
              {slide.tabs.map((tab, index) => (
                <div
                  key={index}
                  className={`cursor-pointer pb-1 px-3 py-1 backdrop-blur-sm rounded-lg ${index === 3 ? 'border-b-2 border-white' : ''
                    }`}
                >
                  {tab}
                </div>
              ))}
            </div>

            {/* Dot Indicators - IMPROVED VISIBILITY */}
            <div className="flex justify-center space-x-2 mt-6">
              {slidesData.map((_, index) => (
                <div
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`w-3 h-3 rounded-full cursor-pointer transition-colors shadow-md ${index === currentSlide ? 'bg-white' : 'bg-white/70 hover:bg-white/90'
                    }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSlider;
