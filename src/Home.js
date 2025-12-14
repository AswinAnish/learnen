import React, { useState, useEffect } from "react";
import "./components/Login.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Course from "./components/Course";

const CourseCard = ({ courseId, title, instructor, rating, reviews, price, onSelect }) => (
  <div className="home-course-card" onClick={() => onSelect(courseId)}>
    <div className="home-course-image">
      <div className="home-course-image-placeholder">Course Image</div>
    </div>
    <div className="home-course-content">
      <h3 className="home-course-title">{title}</h3>
      <p className="home-course-instructor">{instructor}</p>
      <div className="home-course-rating">
        <span className="home-course-rating-value">{rating}</span>
        <span className="home-course-rating-stars">★★★★★</span>
        <span className="home-course-rating-count">({reviews.toLocaleString()})</span>
      </div>
      <div className="home-course-price">
        <span className="home-course-price-current">${price}</span>
      </div>
    </div>
  </div>
);

const Home = ({ theme, onThemeToggle, onMyLearningClick, onUserClick, onHomeClick }) => {
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await fetch("/DB/data.json");
        const data = await response.json();
        setCourses(data.courses.slice(0, 4));
      } catch (error) {
        // Error fetching courses
      }
    };
    fetchCourses();
  }, []);

  if (selectedCourseId) {
    return (
      <>
        <Navbar theme={theme} onThemeToggle={onThemeToggle} onMyLearningClick={onMyLearningClick} onUserClick={onUserClick} onHomeClick={onHomeClick} />
        <Course courseId={selectedCourseId} theme={theme} onBack={() => setSelectedCourseId(null)} />
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar theme={theme} onThemeToggle={onThemeToggle} onMyLearningClick={onMyLearningClick} onUserClick={onUserClick} onHomeClick={onHomeClick} />
      <div className="home-content">
        {/* Hero Section */}
        <section className="home-hero">
          <div className="home-hero-content">
            <h1 className="home-hero-title">Learn without limits</h1>
            <p className="home-hero-subtitle">
              Start, switch, or advance your career with thousands of courses, Professional Certificates, and degrees from world-class instructors.
            </p>
            <div className="home-hero-search">
              <input type="text" placeholder="What do you want to learn?" className="home-hero-search-input" />
              <button className="home-hero-search-btn">Search</button>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="home-categories">
          <h2 className="home-section-title">Top categories</h2>
          <div className="home-categories-grid">
            <div className="home-category-card">
              <div className="home-category-icon">💻</div>
              <h3>Development</h3>
            </div>
            <div className="home-category-card">
              <div className="home-category-icon">🎨</div>
              <h3>Design</h3>
            </div>
            <div className="home-category-card">
              <div className="home-category-icon">📊</div>
              <h3>Business</h3>
            </div>
            <div className="home-category-card">
              <div className="home-category-icon">📱</div>
              <h3>Marketing</h3>
            </div>
            <div className="home-category-card">
              <div className="home-category-icon">🎵</div>
              <h3>Music</h3>
            </div>
            <div className="home-category-card">
              <div className="home-category-icon">📸</div>
              <h3>Photography</h3>
            </div>
          </div>
        </section>

        {/* Featured Courses Section */}
        <section className="home-courses">
          <h2 className="home-section-title">Featured courses</h2>
          <div className="home-courses-grid">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                courseId={course.id}
                title={course.title}
                instructor={course.instructor}
                rating={course.rating}
                reviews={course.reviews}
                price={course.price}
                onSelect={setSelectedCourseId}
              />
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
};

export default Home;
