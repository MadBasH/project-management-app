import React, { useState } from 'react';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username) return;
    
    // LocalStorage kullanımı
    localStorage.setItem('user', username);
    onLogin(username);
  };

  return (
    <div className="login-container">
      <div className="card login-card">
        <h2>Giriş Yap</h2>
        <p>Devam etmek için bir kullanıcı adı girin.</p>
        <form onSubmit={handleSubmit}>
          <input 
            type="text" 
            placeholder="Kullanıcı Adı" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: '90%', marginBottom: '1rem' }}
          />
          <button type="submit" style={{ width: '100%' }}>Giriş Yap</button>
        </form>
      </div>
    </div>
  );
}

export default Login;