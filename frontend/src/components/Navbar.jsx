import React, { useState, useEffect } from 'react';
import { Search, LogOut } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { userAPI } from '../utils/api';

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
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
      // Call logout API endpoint first
      const logoutResponse = await fetch('http://localhost:8000/logout', {
        method: 'GET',
        credentials: 'include',
      });
      
      if (!logoutResponse.ok) {
        console.error('Logout API returned error:', logoutResponse.status);
      }
    } catch (error) {
      console.error('Logout API request failed:', error);
    }
    
    // Clear all local storage
    localStorage.removeItem('user');
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.clear(); // Clear everything to be safe
    
    // Reset user state and navigate
    setUser(null);
    navigate('/login', { replace: true });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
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
        <form onSubmit={handleSearch} className="search-bar" style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ 
            position: 'relative', 
            flex: 1,
            background: '#222',
            borderRadius: '20px',
            border: '1px solid #333',
            padding: '8px 16px',
            display: 'flex',
            alignItems: 'center'
          }}>
            <Search size={20} className="search-icon" style={{ color: '#888', marginRight: '10px' }} />
            <input 
              type="text" 
              placeholder="Search videos..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button 
            type="submit"
            style={{
              padding: '0.6rem 1.5rem',
              background: '#3ea6ff',
              border: 'none',
              borderRadius: '4px',
              color: '#fff',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseEnter={(e) => e.target.style.background = '#2d8fe0'}
            onMouseLeave={(e) => e.target.style.background = '#3ea6ff'}
          >
            Search
          </button>
        </form>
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
