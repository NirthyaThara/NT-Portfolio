import React, { useState } from "react";
import "./Projects.css";

const projects = [
  {
    title: "Expense Tracker ",
    description:
      "A full-stack expense tracker application built with Java and MySQL. Features include user authentication, saving transactions, tracking, and a rich text editor.",
    tech: ["Java", "MySQL", "JDBC", "JWT"],
    link: "https://github.com/NirthyaThara",
    featured: true,
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    icon: "📝",
  },
  {
    title: "LuxeCommerce- An Ecommerce Website",
    description:
      "An academic resource management app for organizing notes, PDFs, and study materials with analytics tracking and activity logging.",
    tech: ["React", "Node.js", "Express", "MySQL", "JWT", "bcrypt"],
    link: "https://github.com/NirthyaThara",
    featured: true,
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    icon: "📚",
  },
  {
    title: "StudyProgress",
    description:
      "Track and visualize your academic progress with interactive dashboards, goal setting, and performance analytics.",
    tech: ["React", "Node.js", "Chart.js"],
    link: "https://github.com/NirthyaThara",
    featured: false,
    gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    icon: "📊",
  },
  {
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio built with React and Tailwind CSS featuring smooth animations, interactive elements, and a clean design.",
    tech: ["React", "Tailwind CSS", "Vite"],
    link: "https://github.com/NirthyaThara",
    featured: false,
    gradient: "linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)",
    icon: "🌐",
  },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section className="projects-section" id="projects">
      {/* Decorative background elements */}
      <div className="projects-bg-glow projects-bg-glow-1" />
      <div className="projects-bg-glow projects-bg-glow-2" />

      <div className="projects-container">
        {/* Section Header */}
        <div className="projects-header">
          <p className="projects-label">PORTFOLIO</p>
          <h2 className="projects-title">
            Featured <span className="projects-title-accent">Projects</span>
          </h2>
          <p className="projects-subtitle">
            A collection of projects that showcase my skills in full-stack
            development, UI/UX design, and problem-solving.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`project-card ${project.featured ? "project-card-featured" : ""
                }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Gradient border glow on hover */}
              <div
                className="project-card-glow"
                style={{
                  background: project.gradient,
                  opacity: hoveredIndex === index ? 1 : 0,
                }}
              />

              <div className="project-card-inner">
                {/* Card header */}
                <div className="project-card-header">
                  <span className="project-icon">{project.icon}</span>
                  <div className="project-card-arrow">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <line x1="7" y1="17" x2="17" y2="7" />
                      <polyline points="7 7 17 7 17 17" />
                    </svg>
                  </div>
                </div>

                {/* Card body */}
                <div className="project-card-body">
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-desc">{project.description}</p>
                </div>

                {/* Tech tags */}
                <div className="project-tech-tags">
                  {project.tech.map((t, i) => (
                    <span key={i} className="project-tech-tag">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View All CTA */}
        <div className="projects-cta">
          <a
            href="https://github.com/NirthyaThara"
            target="_blank"
            rel="noopener noreferrer"
            className="projects-cta-btn"
          >
            <span>View All on GitHub</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
