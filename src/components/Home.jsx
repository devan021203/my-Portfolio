function Home() {
  return (
    <section className="home" id="home">
      <div className="home-content">

        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hi, I'm <span>Devan Sonawane</span>
        </h1>

        <h2>Python Full Stack Developer</h2>

        <p className="description">
          I'm a passionate developer interested in building
          modern, responsive and user-friendly web applications
          using Python, Django, React and MySQL.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>

          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>

            <a
            href="/Devan%20Resume_python_dev.pdf"
            download
            className="secondary-btn"
            >
            Download Resume ↓
            </a>

        </div>
        </div>
        <img
  src="/devan.png"
  alt="Devan Sonawane"
  className="profile-image"
/>
    </section>
  );
}

export default Home;
