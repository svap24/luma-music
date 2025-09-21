import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <div style={{
      width: '220px',
      background: '#000',
      padding: '1rem',
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem'
    }}>
      <h2>Luma Music</h2>
      <Link to="/">Home</Link>
      <Link to="/search">Search</Link>
      <Link to="/library">Your Library</Link>
    </div>
  );
};

export default Sidebar;
