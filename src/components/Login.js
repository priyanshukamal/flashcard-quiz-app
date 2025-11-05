import React, { useState, useEffect } from 'react';
import '../styles/Login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Load dark mode preference
    if (localStorage.getItem('darkMode') === 'enabled') {
      document.body.classList.add('dark-mode');
      document.getElementById('darkModeToggle').textContent = '☀';
    }
  }, []);

  const handleLogin = () => {
    if (username === 'user' && password === 'pass123') {
      setError('');
      if (rememberMe) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('username', username);
      } else {
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('username', username);
      }
      onLogin();
    } else {
      setError('Invalid username or password. Please try again.');
      setPassword('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin();
    }
  };

  return (
    <div className="screen login-screen active" id="loginScreen">
      <div className="login-box">
        <form id="loginForm">
          <h2>Login</h2>

          <div className="input-box">
            <span className="icon">📧</span>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              onKeyPress={handleKeyPress}
              required
              placeholder=" "
            />
            <label>Username</label>
          </div>

          <div className="input-box">
            <span className="icon">🔒</span>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              required
              placeholder=" "
            />
            <label>Password</label>
          </div>

          <div className="remember-forgot">
            <label>
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              /> Remember me
            </label>
            <a href="#" className="forgot-password">Forgot Password?</a>
          </div>

          <div className="error-message" id="loginError" style={{ display: error ? 'block' : 'none' }}>
            {error}
          </div>

          <button type="button" className="login-btn" id="loginBtn" onClick={handleLogin}>
            Login
          </button>

          <div className="demo-info">
            <p>Demo: <strong>user</strong> / <strong>pass123</strong></p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
