function ProjectSearch({ searchQuery, onSearchChange }) {
  return (
    <div className="search-panel" data-testid="search-panel">
      <h2>Search projects</h2>
      <div className="form-field">
        <label htmlFor="search">Filter by keyword</label>
        <input
          id="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title, category or tag"
        />
      </div>
    </div>
  );
}

export default ProjectSearch;
