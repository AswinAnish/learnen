import React, { useState } from "react";
import Login from "./components/Login";
import Home from "./Home";
import MyLearning from "./components/MyLearning";
import User from "./components/User";
import "./components/Login.css";

const THEME = {
  light: "light",
  dark: "dark",
};

const PAGE = {
  HOME: "home",
  MY_LEARNING: "myLearning",
  USER: "user",
};

function App() {
  const [theme, setTheme] = useState(THEME.dark);
  const [loggedIn, setLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState(PAGE.HOME);
  
  const handleThemeToggle = () => {
    setTheme(theme === THEME.dark ? THEME.light : THEME.dark);
  };
  const themeClass = theme === "light" ? "light" : "dark";

  const renderPage = () => {
    if (!loggedIn) {
      return <Login theme={theme} onLogin={() => setLoggedIn(true)} />;
    }

    switch (currentPage) {
      case PAGE.MY_LEARNING:
        return (
          <MyLearning
            theme={theme}
            onThemeToggle={handleThemeToggle}
            onHomeClick={() => setCurrentPage(PAGE.HOME)}
          />
        );
      case PAGE.USER:
        return (
          <User
            theme={theme}
            onThemeToggle={handleThemeToggle}
            onHomeClick={() => setCurrentPage(PAGE.HOME)}
          />
        );
      default:
        return (
          <Home
            theme={theme}
            onThemeToggle={handleThemeToggle}
            onMyLearningClick={() => setCurrentPage(PAGE.MY_LEARNING)}
            onUserClick={() => setCurrentPage(PAGE.USER)}
            onHomeClick={() => setCurrentPage(PAGE.HOME)}
          />
        );
    }
  };

  return (
    <div className={`login-container ${themeClass}`}>
      {!loggedIn && (
        <button
          className="theme-toggle-btn"
          type="button"
          aria-label={theme === THEME.dark ? "Switch to light mode" : "Switch to dark mode"}
          onClick={handleThemeToggle}
        >
          {theme === THEME.dark ? "🌙" : "☀️"}
        </button>
      )}

      {/* Geometric patterns as global app background */}
      <svg className="login-bg-svg udemy-bg-geo-1" viewBox="0 0 66 66">
        <polygon points="33,5 63,61 3,61" style={{ fill: "var(--udemy-pattern-main)", opacity: 0.39 }}/>
      </svg>
      <svg className="login-bg-svg udemy-bg-geo-2" viewBox="0 0 80 20">
        <polyline points="0,15 10,5 20,15 30,5 40,15 50,5 60,15 70,5 80,15" fill="none" style={{stroke: "var(--udemy-pattern-accent)", strokeWidth: 2, opacity: 0.39}} />
      </svg>
      <svg className="login-bg-svg udemy-bg-geo-3" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="13" style={{ fill: "var(--udemy-pattern-purple)", opacity: 0.39 }}/>
      </svg>
      <svg className="login-bg-svg udemy-bg-geo-4" viewBox="0 0 50 50">
        <rect x="6" y="6" width="38" height="38" rx="12" style={{ fill: "var(--udemy-pattern-main)", opacity: 0.39 }}/>
      </svg>
      <svg className="login-bg-svg udemy-bg-geo-5" viewBox="0 0 80 8">
        <g style={{ fill: "var(--udemy-pattern-main)", opacity: 0.39 }}>
          <circle cx="8" cy="4" r="2"/>
          <circle cx="24" cy="4" r="2"/>
          <circle cx="40" cy="4" r="2"/>
          <circle cx="56" cy="4" r="2"/>
          <circle cx="72" cy="4" r="2"/>
        </g>
      </svg>

      {renderPage()}
    </div>
  );
}

export default App;
