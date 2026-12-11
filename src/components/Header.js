import React from 'react';

/**
 * Header Component
 * Navigation bar with logo, title, and action buttons
 */
const Header = () => {
  const imageBase = `${process.env.PUBLIC_URL}/images`;

  const handleJoinClick = () => {
    window.location.href = 'https://docs.google.com/forms/d/e/1FAIpQLSdTpYtKvZ01bV7l4drV51nnaavL2lEKgLfZNrQUfQcjvu7Yqg/viewform?usp=dialog';
  };

  return (
    <header className="site-header">
      <div className="container-custom">
        <nav className="site-nav flex items-center justify-between px-1">
          {/* Logo Section */}
          <div className="site-brand">
            <div className="site-brand-mark">
              <img src={`${imageBase}/icon.jpg`} alt="" decoding="async" />
            </div>
            <div className="site-brand-copy">
              <h1>Club Robotique</h1>
              <p>Bizerte</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleJoinClick}
            className="site-header-cta"
            aria-label="Rejoindre le club"
          >
            Rejoindre
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
