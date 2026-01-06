import Image from 'next/image';

export default function ProjectsPage() {
  const projectList = [
    { title: "Creative Website", img: "/creative website.png", desc: "A modern, responsive website...", tags: ["HTML/CSS", "JavaScript"] },
    { title: "Mobile App Design", img: "/mobile app design.png", desc: "User interface design...", tags: ["UI/UX", "Mobile"] },
    { title: "Data Visualization", img: "/data visualization.png", desc: "Interactive dashboard...", tags: ["React", "D3.js"] },
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
        </div>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <Image src={project.img} alt={project.title} width={350} height={200} className="image-placeholder" />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}