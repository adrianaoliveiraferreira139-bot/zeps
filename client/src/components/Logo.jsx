import React from 'react';
import '../styles/Logo.css';

const Logo = ({ size = 'medium', showText = true }) => {
  return (
    <div className={`logo-container logo-${size}`}>
      <div className="logo-bubble">
        <span className="logo-icon">💬</span>
      </div>
      {showText && (
        <div className="logo-text">
          <h1 className="logo-title">ZEPS</h1>
          <p className="logo-subtitle">Messaging</p>
        </div>
      )}
    </div>
  );
};

export default Logo;
