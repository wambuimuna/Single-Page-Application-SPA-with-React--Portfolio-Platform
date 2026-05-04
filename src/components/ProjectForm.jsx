import { useState } from 'react';

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!title.trim() || !description.trim()) {
      return;
    }

    onAddProject({
      title: title.trim(),
      description: description.trim(),
    });

    setTitle('');
    setDescription('');
  };

  return (
    <form className="form-panel" onSubmit={handleSubmit} data-testid="project-form">
      <h2>Add a new project</h2>
      <div className="form-field">
        <label htmlFor="project-title">Project title</label>
        <input
          id="project-title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Example: Mobile app redesign"
        />
      </div>
      <div className="form-field">
        <label htmlFor="project-description">Description</label>
        <textarea
          id="project-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe the core idea and outcome"
        />
      </div>
      
      <button className="primary-button" type="submit">
        Add project
      </button>
    </form>
  );
}

export default ProjectForm;
