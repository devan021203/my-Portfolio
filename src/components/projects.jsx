
function Projects() {

  const projects = [
    {
      title: "Loan Management System",
      category: "Full Stack Web Application",
      description:
        "Developed a loan management application where users can register, log in, apply for loans and track application status. Admin can approve or reject loan applications.",
      technologies: ["Angular", "Django", "MySQL", "JWT"],
      github: "https://github.com/devan021203/Loan_Managment_System"
    },
    {
      title: "Billing Management System",
      category: "Full Stack Web Application",
      description:
        "Developed a billing management application to manage customer details, products and transactions with CRUD operations and database integration.",
      technologies: ["React.js", "Python", "Django REST Framework", "MySQL"],
      github: "https://github.com/yourusername/billing-project"
    },
    {
      title: "Weather Application",
      category: "Frontend Web Application",
      description:
        "Created a weather application that allows users to search for a city and view current weather information using a weather API.",
      technologies: ["React.js", "JavaScript", "CSS", "API"],
      github: "https://github.com/devan021203/weather_app"
    }
  ];

  return (
    <section className="projects" id="projects">

      <div className="projects-container">

        <div className="projects-heading">
          <p className="section-subtitle">MY RECENT WORK</p>
          <h2>My <span>Projects</span></h2>
          <p>Some applications I have developed using modern technologies.</p>
        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <div className="project-card" key={index}>

              <div className="project-number">
                0{index + 1}
              </div>

              <div className="project-content">

                <span className="project-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="project-tech">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="github-btn"
                >
                  View on GitHub ↗
                </a>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
