import React, { useState, useEffect } from "react";
import "./Login.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Course from "./Course";

const MyLearning = ({ theme, onThemeToggle, onHomeClick }) => {
  const [myCourses, setMyCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  useEffect(() => {
    const fetchMyLearning = async () => {
      try {
        const response = await fetch("/DB/mylearnin.json");
        const data = await response.json();
        setMyCourses(data.myLearning);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchMyLearning();
  }, []);

  if (selectedCourseId) {
    return (
      <>
        <Navbar theme={theme} onThemeToggle={onThemeToggle} />
        <Course courseId={selectedCourseId} theme={theme} onBack={() => setSelectedCourseId(null)} />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar theme={theme} onThemeToggle={onThemeToggle} onMyLearningClick={() => {}} onUserClick={() => {}} onHomeClick={onHomeClick} />
      <div style={{ cursor: "pointer", color: "var(--udemy-purple)", padding: "16px 24px", textAlign: "left", maxWidth: "1340px", margin: "0 auto" }} onClick={onHomeClick}>
        ← Back to Home
      </div>
      <div className="my-learning-page">
        <div className="my-learning-header">
          <h1 className="my-learning-title">My Learning</h1>
          <p className="my-learning-subtitle">Continue your learning journey</p>
        </div>

        {loading ? (
          <div className="my-learning-loading">Loading your courses...</div>
        ) : myCourses.length === 0 ? (
          <div className="my-learning-empty">
            <p>You haven't enrolled in any courses yet.</p>
            <p>Start learning by browsing our courses!</p>
          </div>
        ) : (
          <div className="my-learning-content">
            <div className="my-learning-grid">
              {myCourses.map((course) => (
                <div
                  key={course.id}
                  className="my-learning-card"
                  onClick={() => setSelectedCourseId(course.courseId)}
                >
                  <div className="my-learning-image">
                    <div className="my-learning-image-placeholder">Course Image</div>
                    <div className="my-learning-progress-overlay">
                      <div className="my-learning-progress-bar">
                        <div
                          className="my-learning-progress-fill"
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <span className="my-learning-progress-text">{course.progress}% Complete</span>
                    </div>
                  </div>
                  <div className="my-learning-card-content">
                    <h3 className="my-learning-card-title">{course.title}</h3>
                    <p className="my-learning-card-instructor">{course.instructor}</p>
                    <div className="my-learning-card-footer">
                      <span className="my-learning-last-accessed">
                        Last accessed: {course.lastAccessed}
                      </span>
                      <button
                        className="my-learning-continue-btn"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedCourseId(course.courseId);
                        }}
                      >
                        Continue Learning
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default MyLearning;

