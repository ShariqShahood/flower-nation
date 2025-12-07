// src/components/CustomCursor.jsx
import React, { useState, useEffect, useCallback } from 'react';
import './CustomCursor.css';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [hidden, setHidden] = useState(false);
  const [clicked, setClicked] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [trailingPosition, setTrailingPosition] = useState([]);

  // Flower emojis for the trailing effect
  const flowerEmojis = ['🌸', '🌺', '🌷', '🌹', '💮', '🏵️', '🌻', '🌼'];

  // Event handlers defined with useCallback
  const onMouseMove = useCallback((e) => {
    setPosition({ x: e.clientX, y: e.clientY });
  }, []);

  const onMouseDown = useCallback(() => {
    setClicked(true);
    setTimeout(() => setClicked(false), 150);
  }, []);

  const onMouseUp = useCallback(() => {
    setClicked(false);
  }, []);

  const onMouseLeave = useCallback(() => {
    setHidden(true);
  }, []);

  const onMouseEnter = useCallback(() => {
    setHidden(false);
  }, []);

  // Update trailing effect
  useEffect(() => {
    const timer = setTimeout(() => {
      setTrailingPosition(prev => {
        const newTrail = [...prev, { x: position.x, y: position.y }];
        if (newTrail.length > 5) {
          return newTrail.slice(1);
        }
        return newTrail;
      });
    }, 50);

    return () => clearTimeout(timer);
  }, [position]);

  useEffect(() => {
    const addEventListeners = () => {
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseenter', onMouseEnter);
      document.addEventListener('mouseleave', onMouseLeave);
      document.addEventListener('mousedown', onMouseDown);
      document.addEventListener('mouseup', onMouseUp);
      
      // Add hover detection for links and buttons
      const links = document.querySelectorAll('a, button, [role="button"]');
      links.forEach(link => {
        link.addEventListener('mouseenter', () => setHovering(true));
        link.addEventListener('mouseleave', () => setHovering(false));
      });
    };

    const removeEventListeners = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      
      // Remove hover detection
      const links = document.querySelectorAll('a, button, [role="button"]');
      links.forEach(link => {
        link.removeEventListener('mouseenter', () => setHovering(true));
        link.removeEventListener('mouseleave', () => setHovering(false));
      });
    };

    addEventListeners();
    return () => removeEventListeners();
  }, [onMouseMove, onMouseEnter, onMouseLeave, onMouseDown, onMouseUp]);

  return (
    <>
      {/* Main Cursor */}
      <div
        className={`custom-cursor ${hidden ? 'hidden' : ''} ${clicked ? 'clicked' : ''} ${hovering ? 'hovering' : ''}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
        }}
      >
        <div className="cursor-inner">
          <div className="flower-icon">🌺</div>
        </div>
        <div className="cursor-outer">🌹</div>
      </div>

      {/* Trailing Flowers */}
      {trailingPosition.map((pos, index) => (
        <div
          key={index}
          className="trailing-flower"
          style={{
            left: `${pos.x}px`,
            top: `${pos.y}px`,
            opacity: 1 - (index * 0.2),
            transform: `scale(${0.5 + (index * 0.1)})`,
            animationDelay: `${index * 0.05}s`,
          }}
        >
          {flowerEmojis[index % flowerEmojis.length]}
        </div>
      ))}

      {/* Click Ripple Effect */}
      {clicked && (
        <div
          className="ripple-effect"
          style={{
            left: `${position.x}px`,
            top: `${position.y}px`,
          }}
        ></div>
      )}
    </>
  );
};

export default CustomCursor;