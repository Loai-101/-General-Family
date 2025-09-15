import React, { useState, useEffect } from 'react';
import OptimizedImage from './OptimizedImage';
import './Loading.css';

const Loading = ({ onLoadingComplete }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    // Start fade out animation after 2 seconds
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, 2000);

    // Complete loading after animation
    const completeTimer = setTimeout(() => {
      setIsVisible(false);
      onLoadingComplete();
    }, 2300);

    return () => {
      clearTimeout(timer);
      clearTimeout(completeTimer);
    };
  }, [onLoadingComplete]);

  if (!isVisible) return null;

  return (
    <div className={`loading-overlay ${isAnimating ? 'loading-fade-out' : ''}`}>
      <div className="loading-content">
        <div className="loading-logo">
          <OptimizedImage 
            src="https://res.cloudinary.com/dvybb2xnc/image/upload/v1757930997/%D8%B4%D8%B9%D8%A7%D8%B1_%D8%A7%D8%B2%D8%B1%D9%82_%D9%88%D8%A7%D8%AE%D8%B6%D8%B1_%D8%AD%D8%AF%D9%8A%D8%AB_%D8%B9%D8%B5%D8%B1%D9%8A_%D9%84%D8%B9%D9%8A%D8%A7%D8%AF%D8%A9_%D8%B7%D8%A8%D9%8A%D8%A9_s4ujav.png" 
            alt="General & Family Logo" 
            className="loading-logo-image"
            lazy={false}
          />
        </div>
        <h1 className="loading-title">General & Family</h1>
      </div>
    </div>
  );
};

export default Loading;
