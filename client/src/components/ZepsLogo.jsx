import React from 'react';
import '../styles/ZepsLogo.css';

const ZepsLogo = ({ size = 'medium', showText = true, className = '' }) => {
  return (
    <div className={`zeps-logo-wrapper ${size} ${className}`}>
      <div className="zeps-logo-box">
        <span className="zeps-logo-emoji">💬</span>
        <span className="zeps-check">✓</span>
      </div>

      {showText && (
        <div className={`zeps-text ${size}`}>
          <h1 style={{ margin: 0 }}>ZEPS</h1>
          <div style={{ fontSize: '12px', color: '#888', marginTop: '-4px', letterSpacing: '1px' }}>Empreendimentos</div>
        </div>
      )}
    </div>
  );
};

export default ZepsLogo;
