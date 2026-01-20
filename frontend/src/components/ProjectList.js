import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

function ProjectList() {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]); // Filtreleme için yeni state
  const [searchTerm, setSearchTerm] = useState(''); // Arama metni
  const [newProjectName, setNewProjectName] = useState('');
  
  // State Yönetimi (Loading & Error)
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  // Arama metni değiştikçe filtreleme yap
  useEffect(() => {
    const results = projects.filter(project =>
      project.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProjects(results);
  }, [searchTerm, projects]);

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/projects`);
      if (!res.ok) throw new Error('Veriler çekilemedi.');
      const data = await res.json();
      setProjects(data);
      setFilteredProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!newProjectName) return;

    try {
      const res = await fetch(`${API_BASE}/projects`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newProjectName, description: 'Proje açıklaması...' })
      });
      if (!res.ok) throw new Error('Proje oluşturulamadı.');
      setNewProjectName('');
      fetchProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div className="loading">Yükleniyor...</div>;
  if (error) return <div className="error-message">Hata: {error}</div>;

  return (
    <div className="container">
      <h1>Projelerim</h1>
      
      {/* Arama Kutusu (Filtreleme) */}
      <div className="search-bar">
        <input 
          type="text" 
          placeholder="Proje ara..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      <form onSubmit={handleCreate} className="input-group">
        <input 
          type="text" 
          placeholder="Yeni Proje Adı..." 
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
        />
        <button type="submit">Oluştur</button>
      </form>

      <div className="list">
        {filteredProjects.length > 0 ? (
          filteredProjects.map(proj => (
            <Link to={`/project/${proj._id}`} key={proj._id} style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="card project-card">
                <h3>{proj.name}</h3>
                <p>{proj.description}</p>
                <span className="badge">{new Date(proj.createdAt).toLocaleDateString()}</span>
              </div>
            </Link>
          ))
        ) : (
          <p>Aradığınız kriterlere uygun proje bulunamadı.</p>
        )}
      </div>
    </div>
  );
}

export default ProjectList;