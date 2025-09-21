import React from 'react';

const MusicCard = ({ title, artist, playSong }) => {
  return (
    <div style={{
      width: '150px',
      background: '#282828',
      padding: '1rem',
      borderRadius: '10px',
      textAlign: 'center'
    }}>
      <h4>{title}</h4>
      <p>{artist}</p>
      <button 
        onClick={playSong} 
        style={{
          marginTop: '0.5rem',
          background: '#1db954',
          border: 'none',
          borderRadius: '20px',
          padding: '0.5rem 1rem',
          color: 'white',
          cursor: 'pointer'
        }}
      >
        Play
      </button>
    </div>
  );
};

export default MusicCard;
