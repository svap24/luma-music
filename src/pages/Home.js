import React, { useState } from 'react';
import MusicCard from '../components/MusicCard';
import PlayerBar from '../components/PlayerBar';
import song1 from '../assets/music/song1.mp3';
import song2 from '../assets/music/song2.mp3';
import song3 from '../assets/music/song3.mp3';

const songs = [
  { id: 1, title: "Shape of You", artist: "Ed Sheeran", file: song1 },
  { id: 2, title: "Blinding Lights", artist: "The Weeknd", file: song2 },
  { id: 3, title: "Levitating", artist: "Dua Lipa", file: song3 },
];

const Home = () => {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playSong = (song) => {
    setCurrentSong(song);
    setIsPlaying(true);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Popular Songs</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {songs.map(song => (
          <MusicCard 
            key={song.id} 
            title={song.title} 
            artist={song.artist} 
            playSong={() => playSong(song)} 
          />
        ))}
      </div>

      {currentSong && (
        <PlayerBar 
          song={currentSong} 
          isPlaying={isPlaying} 
          setIsPlaying={setIsPlaying} 
        />
      )}
    </div>
  );
};

export default Home;

