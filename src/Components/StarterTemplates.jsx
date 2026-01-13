/**
 * StarterTemplates component
 *
 * Showcases various starter code templates that can be reused for future projects.
 * Each template includes a description, tech stack, and link to the code.
 */

import React from "react";

/**
 * Template list
 *
 * An array of objects representing different starter templates available.
 * Each template includes title, description, tech stack, and links to code/demo.
 *
 * Note: The codeUrl values below are placeholder links to educational resources.
 * When implementing your own portfolio, replace these with links to your actual
 * starter template repositories.
 */
const templateList = [
  {
    title: "Responsive Landing Page",
    description:
      "A modern, mobile-first landing page template with hero section, features grid, testimonials, and contact form. Perfect for product launches or marketing campaigns.",
    techStack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    codeUrl: "https://github.com/microsoft/Web-Dev-For-Beginners",
    demoUrl: null,
    category: "Marketing",
  },
  {
    title: "React Dashboard Starter",
    description:
      "Full-featured admin dashboard template with authentication, charts, tables, and dark mode. Built with React and modern UI components.",
    techStack: ["React", "React Router", "Chart.js", "CSS Modules"],
    codeUrl: "https://github.com/microsoft/Web-Dev-For-Beginners",
    demoUrl: null,
    category: "Admin",
  },
  {
    title: "Blog Platform Template",
    description:
      "Clean and minimal blog template with markdown support, tags, search functionality, and responsive design. Great for personal or technical blogs.",
    techStack: ["React", "Markdown", "CSS3", "Local Storage"],
    codeUrl: "https://github.com/microsoft/Web-Dev-For-Beginners",
    demoUrl: null,
    category: "Content",
  },
  {
    title: "E-commerce Product Page",
    description:
      "Modern e-commerce product page with image gallery, size/color selection, shopping cart integration, and mobile-optimized checkout flow.",
    techStack: ["React", "Redux", "Styled Components", "API Integration"],
    codeUrl: "https://github.com/microsoft/Web-Dev-For-Beginners",
    demoUrl: null,
    category: "E-commerce",
  },
  {
    title: "Portfolio Website Template",
    description:
      "Customizable portfolio template with project showcase, about section, skills display, and contact form. Perfect for developers and designers.",
    techStack: ["React", "CSS3", "Parcel", "GitHub Pages"],
    codeUrl: "https://github.com/microsoft/codespaces-project-template-js",
    demoUrl: null,
    category: "Portfolio",
  },
  {
    title: "API Integration Starter",
    description:
      "Boilerplate for building applications with RESTful API integration, error handling, loading states, and data caching strategies.",
    techStack: ["React", "Axios", "React Query", "TypeScript"],
    codeUrl: "https://github.com/microsoft/Web-Dev-For-Beginners",
    demoUrl: null,
    category: "Backend",
  },
];

const StarterTemplates = () => {
  return (
    <section className="padding" id="starter-templates">
      <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Starter Templates</h2>
      <p style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 3rem" }}>
        Collection of production-ready starter templates for common web development needs. Each
        template is fully customizable and includes best practices for modern web development.
      </p>
      <div className="template-grid">
        {templateList.map((template) => (
          <div className="template-card" key={template.title}>
            <div className="template-header">
              <h3>{template.title}</h3>
              <span className="template-category">{template.category}</span>
            </div>
            <p className="template-description">{template.description}</p>
            <div className="template-tech-stack">
              {template.techStack.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>
            <div className="template-links">
              <a
                href={template.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="template-link"
              >
                View Code
              </a>
              {template.demoUrl && (
                <a
                  href={template.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="template-link demo-link"
                >
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StarterTemplates;
