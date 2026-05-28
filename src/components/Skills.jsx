import "./Skills.css";

export default function Skills() {

  const skills = [
    {
      title: "Frontend",
      tech: ["React", "Tailwind", "JavaScript", "HTML", "CSS"],
      bg: "/images-pattern/pattern_port1.jpg"
    },
    {
      title: "Backend",
      tech: ["Express", "Flask", "REST APIs", "Node.js", "Java"],
      bg: "/images-pattern/pattern-port2.jpg"
    },
    {
      title: "Database",
      tech: ["MongoDB", "Oracle", "MySQL"],
      bg: "/images-pattern/pattern_port3.jpg"
    },
    {
      title: "Tools",
      tech: ["Git", "VS Code", "Postman", "GitHub", "Azure", "Docker"],
      bg: "/images-pattern/pattern_port4.jpg"
    }
  ];

  const TAB_H = 38; // height of each folder tab in px

  return (
    <section className="skills-section">


      {skills.map((skill, index) => (
        <div
          key={index}
          className="skill-sticky-wrapper"
          style={{
            top: `${index * TAB_H}px`,
            height: `calc(100vh - ${index * TAB_H}px)`,
            zIndex: index + 1,
          }}
        >

          {/* ── folder tab ── */}
          <div className="folder-tab">
            <span className="folder-tab-num">0{index + 1}</span>
            <span className="folder-tab-label">{skill.title}</span>
          </div>

          {/* ── card body ── */}
          <div className="skill-card">

            <img
              src={skill.bg}
              alt=""
              className="skill-bg"
            />

            <div className="skill-overlay" />

            <div className="skill-content">

              <div>
                <p className="skill-subtitle">SKILL SET</p>
                <h1>{skill.title}</h1>
              </div>

              <div className="tech-list">
                {skill.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

            </div>

          </div>

        </div>
      ))}

    </section>
  );
}