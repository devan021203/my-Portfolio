
function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "JavaScript", "React.js", "Bootstrap"]
    },
    {
      title: "Backend Development",
      skills: ["Python", "Django", "Django REST Framework", "FastAPI", "REST APIs"]
    },
    {
      title: "Database",
      skills: ["MySQL", "SQL"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Postman"]
    }
  ];

  return (
    <section className="skills" id="skills">

      <div className="skills-container">

        <div className="skills-heading">
          <p className="section-subtitle">MY TECHNICAL EXPERTISE</p>
          <h2>My <span>Skills</span></h2>
          <p>Technologies and tools I use to build web applications.</p>
        </div>

        <div className="skills-grid">

          {skillCategories.map((category, index) => (
            <div className="skill-card" key={index}>

              <h3>{category.title}</h3>

              <div className="skill-list">
                {category.skills.map((skill, skillIndex) => (
                  <span className="skill-item" key={skillIndex}>
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
