import React, { useState, useEffect } from "react";
import "./Login.css";

const Course = ({ courseId, theme, onBack }) => {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        const response = await fetch("/DB/data.json");
        const data = await response.json();
        const foundCourse = data.courses.find(c => c.id === parseInt(courseId));
        setCourse(foundCourse);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    if (courseId) {
      fetchCourse();
    }
  }, [courseId]);

  if (loading) {
    return (
      <div className="course-page">
        <div className="course-loading">Loading...</div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="course-page">
        <div className="course-error">Course not found</div>
      </div>
    );
  }

  return (
    <div className="course-page-wrapper">
      <div className="course-page">
        <div className="course-header">
        <div className="course-header-content">
          <div className="course-breadcrumb">
            <span>Development</span> / <span>Programming Languages</span> / <span>{course.category}</span>
          </div>
          <h1 className="course-title-main">{course.title}</h1>
          <p className="course-subtitle">{course.description}</p>
          <div className="course-meta">
            <div className="course-rating-header">
              <span className="course-rating-value">{course.rating}</span>
              <div className="course-stars">★★★★★</div>
              <span className="course-reviews-count">({course.reviews.toLocaleString()} ratings)</span>
            </div>
            <span className="course-students">{course.students.toLocaleString()} students</span>
          </div>
          <div className="course-instructor-header">
            <span>Created by</span>
            <strong>{course.instructor}</strong>
          </div>
        </div>
        <div className="course-sidebar">
          <div className="course-card-sidebar">
            <div className="course-image-sidebar">
              <div className="course-image-placeholder">Course Image</div>
            </div>
            <div className="course-price-sidebar">
              <span className="course-price-current">${course.price}</span>
              <span className="course-price-original">${course.originalPrice}</span>
              <span className="course-discount-badge">Bestseller</span>
            </div>
            <button className="course-add-to-cart">Add to cart</button>
            <button className="course-buy-now">Buy now</button>
            <div className="course-guarantee">30-Day Money-Back Guarantee</div>
            <div className="course-features-sidebar">
              <div className="course-feature-item">
                <span>✓</span> Full lifetime access
              </div>
              <div className="course-feature-item">
                <span>✓</span> Access on mobile and TV
              </div>
              <div className="course-feature-item">
                <span>✓</span> Certificate of completion
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="course-content-wrapper">
        <div className="course-main-content">
          <div className="course-section">
            <h2 className="course-section-title">What you'll learn</h2>
            <div className="course-learning-items">
              <div className="course-learning-item">✓ Master modern JavaScript from scratch</div>
              <div className="course-learning-item">✓ Build real-world projects</div>
              <div className="course-learning-item">✓ Understand complex concepts</div>
              <div className="course-learning-item">✓ Write clean and professional code</div>
              <div className="course-learning-item">✓ Work with modern frameworks</div>
              <div className="course-learning-item">✓ Debug and solve problems efficiently</div>
            </div>
          </div>

          <div className="course-section">
            <h2 className="course-section-title">Course content</h2>
            <div className="course-content-stats">
              <span>{course.lectures} lectures</span>
              <span>•</span>
              <span>{course.duration} total length</span>
            </div>
            <div className="course-curriculum">
              <div className="course-curriculum-section">
                <div className="course-curriculum-header">
                  <span>Section 1: Getting Started</span>
                  <span>5 lectures • 25min</span>
                </div>
              </div>
              <div className="course-curriculum-section">
                <div className="course-curriculum-header">
                  <span>Section 2: Fundamentals</span>
                  <span>12 lectures • 2.5 hours</span>
                </div>
              </div>
              <div className="course-curriculum-section">
                <div className="course-curriculum-header">
                  <span>Section 3: Advanced Topics</span>
                  <span>18 lectures • 4 hours</span>
                </div>
              </div>
            </div>
          </div>

          <div className="course-section">
            <h2 className="course-section-title">Requirements</h2>
            <ul className="course-requirements">
              <li>No prior knowledge required</li>
              <li>Basic computer skills</li>
              <li>Internet connection</li>
            </ul>
          </div>

          <div className="course-section">
            <h2 className="course-section-title">Description</h2>
            <p className="course-description-text">{course.description}</p>
            <p className="course-description-text">
              This comprehensive course will take you from beginner to advanced level. You'll learn everything you need to know to build modern applications and advance your career.
            </p>
          </div>

          <div className="course-section">
            <h2 className="course-section-title">Instructor</h2>
            <div className="course-instructor-detail">
              <div className="course-instructor-avatar">
                <div className="course-instructor-avatar-placeholder">{course.instructor.charAt(0)}</div>
              </div>
              <div className="course-instructor-info">
                <h3>{course.instructor}</h3>
                <p>Senior Instructor</p>
                <div className="course-instructor-stats">
                  <span>4.6 Instructor Rating</span>
                  <span>•</span>
                  <span>250,000+ Reviews</span>
                  <span>•</span>
                  <span>500,000+ Students</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
      {onBack && (
        <div className="course-back-link" onClick={onBack}>
          ← Back to Home
        </div>
      )}
    </div>
  );
};

export default Course;

