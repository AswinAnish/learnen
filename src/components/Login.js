import React, { useState } from "react";
import "./Login.css";

const Login = ({ theme, onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Simple form handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const resp = await fetch("/DB/users.json"); // Path to public/DB/users.json
      if (!resp.ok) throw new Error("404");
      const data = await resp.json();
      const match = data.users.find(
        (u) => u.username === username && u.password === password
      );
      if (match) {
        if (onLogin) onLogin();
      } else {
        setError("Invalid username or password");
      }
    } catch (err) {
      setError("Error accessing user database");
    }
  };

  const themeClass = theme === "light" ? "light" : "dark";
  return (
    <div className={themeClass}>
      <form className="login-form" onSubmit={handleSubmit}>
        <h1 className="login-title">Sign In</h1>
        <div className="login-input-group">
          <label htmlFor="email">Username</label>
          <input type="text" id="email" name="username" placeholder="Enter your username" autoComplete="username" required value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <div className="login-input-group">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" name="password" placeholder="Enter your password" autoComplete="current-password" required value={password} onChange={e => setPassword(e.target.value)} />
        </div>
        {error && <div style={{ color: '#b32e2e', marginBottom: 8, textAlign: 'left', fontSize: 15 }}>{error}</div>}
        <button className="login-btn" type="submit">Login</button>
        <div className="login-footer">
          <span>Forgot password?</span>
        </div>
      </form>
    </div>
  );
};

export default Login;
