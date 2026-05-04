import ProjectCard from './ProjectCard.jsx';

function ProjectList({ projects }) {
  if (!projects.length) {
    return <div className="no-results">No projects match your search.</div>;
  }

  return (
    <div className="project-grid">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectList;
