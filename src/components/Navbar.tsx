import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { getAuthToken, clearAuthToken } from '../api';
import './Navbar.css';

export const Navbar = () => {
  const token = getAuthToken();
  const navigate = useNavigate();
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleLogout = () => {
    clearAuthToken();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          coinbase
        </Link>
        <div className="navbar-links desktop-only">
          <Link to="#">Explore</Link>
          <Link to="#">Learn</Link>
          <Link to="#">Individuals</Link>
          <Link to="#">Businesses</Link>
          <Link to="#">Developers</Link>
          <Link to="#">Company</Link>
        </div>
        <div className="navbar-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          {token ? (
            <>
              <Link to="/dashboard" className="navbar-link">Dashboard</Link>
              <button onClick={handleLogout} className="btn-primary">Sign out</button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Sign in</Link>
              <Link to="/register" className="btn-primary">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
