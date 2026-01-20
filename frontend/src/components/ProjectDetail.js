import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000/api';

function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [newTaskTitle, setNewTaskTitle] = useState('');

  useEffect(() => {
    fetchProjectDetails();
  }, [id]);

  const fetchProjectDetails = async () => {
    const res = await fetch(`${API_BASE}/projects/${id}`);
    if (res.ok) {
      const data = await res.json();
      setProject(data);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTaskTitle) return;

    await fetch(`${API_BASE}/projects/${id}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: newTaskTitle })
    });
    setNewTaskTitle('');
    fetchProjectDetails();
  };

  const updateStatus = async (taskId, newStatus) => {
    await fetch(`${API_BASE}/tasks/${taskId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus })
    });
    fetchProjectDetails();
  };

  const deleteTask = async (taskId) => {
    if(!window.confirm('Silmek istediğinize emin misiniz?')) return;
    await fetch(`${API_BASE}/tasks/${taskId}`, { method: 'DELETE' });
    fetchProjectDetails();
  };

  if (!project) return <div>Yükleniyor...</div>;

  return (
    <div className="container">
      <button onClick={() => navigate('/')} style={{ background: '#64748b', marginBottom: '20px' }}>&larr; Geri Dön</button>
      <div className="card">
        <h2>{project.name}</h2>
        <p>{project.description}</p>
      </div>

      <h3>Görevler</h3>
      <form onSubmit={addTask} className="input-group">
        <input 
          type="text" 
          placeholder="Yeni görev ekle..." 
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit">+ Ekle</button>
      </form>

      <div className="card">
        {project.tasks && project.tasks.length > 0 ? (
          project.tasks.map(task => (
            <div key={task._id} className="task-item">
              <span style={{ textDecoration: task.status === 'Tamamlandı' ? 'line-through' : 'none' }}>
                {task.title}
              </span>
              <div className="task-actions">
                <select 
                  value={task.status} 
                  onChange={(e) => updateStatus(task._id, e.target.value)}
                  className="status-select"
                >
                  <option value="Beklemede">Beklemede</option>
                  <option value="Devam Ediyor">Devam Ediyor</option>
                  <option value="Tamamlandı">Tamamlandı</option>
                </select>
                <button onClick={() => deleteTask(task._id)} className="delete">Sil</button>
              </div>
            </div>
          ))
        ) : (
          <p style={{ color: '#94a3b8', textAlign: 'center' }}>Henüz görev yok.</p>
        )}
      </div>
    </div>
  );
}

export default ProjectDetail;