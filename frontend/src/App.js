import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import Login from './components/Login';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Sayfa yüklendiğinde LocalStorage kontrolü
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const handleLogin = (username) => {
    setUser(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <Router>
      <div className="app-layout">
        {user && (
          <header className="main-header">
            <span>Merhaba, <b>{user}</b></span>
            <button onClick={handleLogout} className="logout-btn">Çıkış Yap</button>
          </header>
        )}

        <div className="main-content">
          <Routes>
            <Route path="/" element={
              user ? <ProjectList /> : <Login onLogin={handleLogin} />
            } />
            <Route path="/project/:id" element={
              user ? <ProjectDetail /> : <Navigate to="/" />
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;