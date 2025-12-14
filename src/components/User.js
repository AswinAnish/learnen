import React from "react";
import "./Login.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

const User = ({ theme, onThemeToggle, onHomeClick }) => {
  return (
    <>
      <Navbar theme={theme} onThemeToggle={onThemeToggle} onMyLearningClick={() => {}} onUserClick={() => {}} onHomeClick={onHomeClick} />
      <div style={{ cursor: "pointer", color: "var(--udemy-purple)", padding: "16px 24px", textAlign: "left", maxWidth: "1340px", margin: "0 auto" }} onClick={onHomeClick}>
        ← Back to Home
      </div>
      <div className="user-page">
        <div className="user-header">
          <div className="user-avatar-large">
            <div className="user-avatar-placeholder">A</div>
          </div>
          <div className="user-info">
            <h1 className="user-name">Aswin</h1>
            <p className="user-email">aswin@example.com</p>
            <p className="user-join-date">Member since January 2024</p>
          </div>
        </div>

        <div className="user-content">
          <div className="user-section">
            <h2 className="user-section-title">Account Settings</h2>
            <div className="user-settings-list">
              <div className="user-setting-item">
                <div className="user-setting-label">
                  <span className="user-setting-icon">👤</span>
                  <div>
                    <h3>Profile Information</h3>
                    <p>Update your name, email, and profile picture</p>
                  </div>
                </div>
                <button className="user-setting-btn">Edit</button>
              </div>

              <div className="user-setting-item">
                <div className="user-setting-label">
                  <span className="user-setting-icon">🔒</span>
                  <div>
                    <h3>Password & Security</h3>
                    <p>Change your password and manage security settings</p>
                  </div>
                </div>
                <button className="user-setting-btn">Edit</button>
              </div>

              <div className="user-setting-item">
                <div className="user-setting-label">
                  <span className="user-setting-icon">🔔</span>
                  <div>
                    <h3>Notifications</h3>
                    <p>Manage your email and push notification preferences</p>
                  </div>
                </div>
                <button className="user-setting-btn">Edit</button>
              </div>

              <div className="user-setting-item">
                <div className="user-setting-label">
                  <span className="user-setting-icon">💳</span>
                  <div>
                    <h3>Billing & Payments</h3>
                    <p>Manage your payment methods and billing information</p>
                  </div>
                </div>
                <button className="user-setting-btn">Edit</button>
              </div>
            </div>
          </div>

          <div className="user-section">
            <h2 className="user-section-title">Learning Statistics</h2>
            <div className="user-stats-grid">
              <div className="user-stat-card">
                <div className="user-stat-value">3</div>
                <div className="user-stat-label">Courses Enrolled</div>
              </div>
              <div className="user-stat-card">
                <div className="user-stat-value">60%</div>
                <div className="user-stat-label">Average Progress</div>
              </div>
              <div className="user-stat-card">
                <div className="user-stat-value">45</div>
                <div className="user-stat-label">Hours Learned</div>
              </div>
              <div className="user-stat-card">
                <div className="user-stat-value">12</div>
                <div className="user-stat-label">Certificates Earned</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default User;

