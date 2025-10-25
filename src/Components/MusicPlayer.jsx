import React, { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaVolumeUp } from "react-icons/fa";

const MusicPlayer = ({ song }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(1);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) audioRef.current.play();
    }
  }, [song]);

  const togglePlayPause = () => {
    if (isPlaying) audioRef.current.pause();
    else audioRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    audioRef.current.volume = newVolume;
    setVolume(newVolume);
  };

  const container = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginTop: "30px",
  };

  const imageStyle = {
    width: "180px",
    height: "180px",
    borderRadius: "12px",
    marginBottom: "10px",
    objectFit: "cover",
  };

  const title = {
    fontSize: "18px",
    fontWeight: "600",
  };

  const artist = {
    color: "#aaa",
    marginBottom: "10px",
  };

  const controls = {
    display: "flex",
    gap: "20px",
    marginTop: "15px",
    alignItems: "center",
  };

  const volumeContainer = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "15px",
  };

  return (
    <div style={container}>
      <img src={song.cover} alt={song.title} style={imageStyle} />
      <h3 style={title}>{song.title}</h3>
      <p style={artist}>{song.artist}</p>

      <audio ref={audioRef}>
        <source src={song.src} type="audio/mp3" />
      </audio>

      <div style={controls}>
        {isPlaying ? (
          <FaPause size={30} onClick={togglePlayPause} style={{ cursor: "pointer" }} />
        ) : (
          <FaPlay size={30} onClick={togglePlayPause} style={{ cursor: "pointer" }} />
        )}
      </div>

      <div style={volumeContainer}>
        <FaVolumeUp />
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={handleVolumeChange}
        />
      </div>
    </div>
  );
};

export default MusicPlayer;
