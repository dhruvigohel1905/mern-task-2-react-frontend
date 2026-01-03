import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContex';
import './Navbar.css';

function Navbar() {
  const authContext = useContext(AuthContext);
  const { user, logout } = authContext || {};
  const navigate = useNavigate();

  const handleLogout = () => {
    logout?.();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo */}
        <div className="navbar-logo" onClick={() => navigate('/')}>
          <span className="logo-text">StoreHub</span>
        </div>

        {/* Nav Links */}
        <div className="navbar-menu">
          <a href="/" className="nav-link">
            Products
          </a>
          <a href="/add-product" className="nav-link">
            Add Product
          </a>
        </div>

        {/* User Section */}
        <div className="navbar-user">
          {user ? (
            <>
              <div className="user-info">
                <span className="user-email">{user.email || 'User'}</span>
              </div>
              <button onClick={handleLogout} className="btn-logout">
                Logout
              </button>
            </>
          ) : (
            <div className="auth-buttons">
              <button
                onClick={() => navigate('/login')}
                className="btn-login"
              >
                Login
              </button>
              <button
                onClick={() => navigate('/register')}
                className="btn-register"
              >
                Register
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
