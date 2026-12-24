
import React from "react";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <div className="about-heading">
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>I'm Devan Sonawane</h3>

            <p>
              I am a passionate Python Full Stack Developer
              and a Computer Science graduate. I enjoy
              developing web applications and solving
              real-world problems through technology.
            </p>

            <p>
              I have knowledge of Python, Django, React.js,
              JavaScript, HTML, CSS and MySQL. I have also
              worked on projects like Loan Management System
              and Billing Management System.
            </p>

            <p>
              My goal is to improve my development skills
              and contribute to building useful and
              user-friendly software applications.
            </p>

            <a href="#contact" className="primary-btn">
              Let's Connect
            </a>
          </div>

          <div className="about-details">

            <div className="detail-card">
              <h4>Education</h4>
              <p>B.Sc. Computer Science</p>
              <span>K.V. Pendhkar College | 2025</span>
            </div>

            <div className="detail-card">
              <h4>Development</h4>
              <p>Python Full Stack</p>
              <span>Frontend & Backend Development</span>
            </div>

            <div className="detail-card">
              <h4>Experience</h4>
              <p>Fresher</p>
              <span>Open to learning and opportunities</span>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
