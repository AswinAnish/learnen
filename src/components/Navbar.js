import React from "react";

const Navbar = ({ theme, onThemeToggle, onMyLearningClick, onUserClick, onHomeClick }) => {
  return (
    <header className="home-header">
      <div className="home-nav">
        <div
          className="home-logo"
          onClick={onHomeClick ? onHomeClick : () => {}}
          style={{ cursor: onHomeClick ? "pointer" : "default" }}
        >
          Our Learning
        </div>
        <nav className="home-nav-links">
          <button
            type="button"
            className="home-nav-link"
            onClick={() => {
              if (onMyLearningClick) onMyLearningClick();
            }}
          >
            My Learning
          </button>
          <button
            className="home-theme-toggle"
            type="button"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={onThemeToggle}
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </button>
          <div
            className="home-user-icon"
            onClick={() => {
              if (onUserClick) onUserClick();
            }}
          >
            👤
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;

