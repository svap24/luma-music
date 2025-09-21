import React, { useRef, useEffect } from 'react';

const PlayerBar = ({ song, isPlaying, setIsPlaying }) => {
  const audioRef = useRef(new Audio(song.file));

  useEffect(() => {
    audioRef.current.pause();
    audioRef.current = new Audio(song.file);
    if (isPlaying) {
      audioRef.current.play();
    }

    const handleEnded = () => setIsPlaying(false);
    audioRef.current.addEventListener('ended', handleEnded);

    return () => {
      audioRef.current.removeEventListener('ended', handleEnded);
      audioRef.current.pause();
    };
  }, [song]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div style={{
      height: '80px',
      background: '#181818',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 1rem',
      position: 'fixed',
      bottom: 0,
      width: '100%',
      zIndex: 100
    }}>
      <div>
        <p>{song.title} - {song.artist}</p>
      </div>
      <div>
        <button onClick={togglePlay} style={{
          background: 'none',
          border: 'none',
          color: 'white',
          fontSize: '1.5rem',
          cursor: 'pointer'
        }}>
          {isPlaying ? '⏸' : '▶️'}
        </button>
      </div>
      <div style={{ flex: 1, marginLeft: '1rem', marginRight: '1rem' }}>
        <input type="range" min="0" max="100" style={{ width: '100%' }} />
      </div>
    </div>
  );
};

export default PlayerBar;

