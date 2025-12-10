import React, { useState, useEffect } from 'react';
import { Search, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { userAPI } from '../utils/api';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check localStorage for user
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    } else {
      // Try to fetch current user
      fetchCurrentUser();
    }
  }, []);

  const fetchCurrentUser = async () => {
    try {
      const response = await userAPI.getCurrentUser();
      const userData = response.data;
      setUser(userData);
      localStorage.setItem('user', JSON.stringify(userData));
    } catch (error) {
      console.log('Not logged in');
    }
  };

  const handleLogout = async () => {
    try {
      await userAPI.logout();
      localStorage.removeItem('user');
      setUser(null);
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          <div className="play-icon">▶</div>
          <span>PLAY</span>
        </Link>
      </div>
      
      <div className="nav-center">
        <div className="search-bar">
          <Search size={20} className="search-icon" />
          <input type="text" placeholder="Search" />
        </div>
      </div>
      
      <div className="nav-right">
        {user ? (
          <>
            <Link to="/profile" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: '#fff' }}>
              <img 
                src={user.avatar || 'https://via.placeholder.com/32'} 
                alt={user.fullName}
                style={{ width: '32px', height: '32px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <span>{user.fullName}</span>
            </Link>
            <button 
              onClick={handleLogout}
              className="btn btn-text"
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <LogOut size={18} />
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn btn-text">Log in</Link>
            <Link to="/signup" className="btn btn-primary">Sign up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
