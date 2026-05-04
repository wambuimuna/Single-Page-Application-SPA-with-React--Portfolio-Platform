import { useState } from 'react';
import ProjectForm from './components/ProjectForm.jsx';
import ProjectSearch from './components/ProjectSearch.jsx';
import ProjectList from './components/ProjectList.jsx';

const initialProjects = [
  {
    id: 1,
    title: 'Brand Refresh for Nova',
    description: 'A polished refresh with new messaging, color system, and web concept for a fast-growing startup.',
  },
  {
    id: 2,
    title: 'E-commerce Launch Kit',
    description: 'A responsive product showcase with persuasive layouts and a clean checkout flow.',
  },
  {
    id: 3,
    title: 'Campaign Visuals for Pulse',
    description: 'A cross-channel campaign design set for social, email, and landing page activations.',
  },
];

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddProject = (newProject) => {
    setProjects((prev) => [
      { id: prev.length + 1, ...newProject },
      ...prev,
    ]);
  };

  const handleSearchChange = (query) => {
    setSearchQuery(query);
  };

  const filteredProjects = projects.filter((project) => {
    const normalizedQuery = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.description.toLowerCase().includes(normalizedQuery)
    );
  });

  return (
    <div className="page-shell">
      <nav className="site-header">
        <div className="header-brand">Creative Agency</div>
      </nav>

      <main>
        <section className="controls-section">
          <ProjectSearch searchQuery={searchQuery} onSearchChange={handleSearchChange} />
          <ProjectForm onAddProject={handleAddProject} />
        </section>

        <section className="project-section">
          <div className="section-heading">
            <h2>Recent projects</h2>
            <p>{filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''} available</p>
          </div>
          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}

export default App;
