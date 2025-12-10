import React from 'react';
import { Home, ThumbsUp, History, Video, Folder, Users, HelpCircle, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: ThumbsUp, label: 'Liked Videos', path: '/liked-videos' },
    { icon: History, label: 'History', path: '/history' },
    { icon: Video, label: 'My Profile', path: '/profile' },
    { icon: Folder, label: 'Studio', path: '/studio' },
  ];

  return (
    <div className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item, index) => (
          <Link to={item.path} key={index} className="sidebar-item">
            <item.icon size={20} />
            <span>{item.label}</span>
          </Link>
        ))}
      </div>
      
      <div className="sidebar-footer">
        <div className="sidebar-item">
          <HelpCircle size={20} />
          <span>Support</span>
        </div>
        <div className="sidebar-item">
          <Settings size={20} />
          <span>Settings</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
