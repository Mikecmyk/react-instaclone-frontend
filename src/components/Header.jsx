// src/components/Header.jsx

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { logout } from '../api';
import './Header.css'; // We'll create this CSS next

const Header = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Clear the token from localStorage
    navigate('/login'); // Redirect to login page
  };

  return (
    <header className="main-header">
      <div className="header-content">
        <h1 className="logo">InstaDemo</h1>
        <nav className="header-nav">
          <button onClick={handleLogout} className="logout-button">
            Log Out
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;