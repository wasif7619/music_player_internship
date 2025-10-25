import React, { useState } from "react";
import MusicPlayer from "./Components/MusicPlayer";
import Playlist from "./Components/Playlist";
import SearchBar from "./Components/SearchBar";
import CategoryTabs from "./Components/CategoryTabs";
import songsData from "./data/songsData";

const App = () => {
  const [songs] = useState(songsData);
  const [currentSong, setCurrentSong] = useState(songsData[0]);
  const [filteredSongs, setFilteredSongs] = useState(songsData);

  const handleSearch = (query) => {
    setFilteredSongs(
      songs.filter((song) =>
        song.title.toLowerCase().includes(query.toLowerCase())
      )
    );
  };

  const handleCategory = (category) => {
    if (category === "All") setFilteredSongs(songs);
    else setFilteredSongs(songs.filter((song) => song.category === category));
  };

  const appStyle = {
    backgroundColor: "#121212",
    color: "white",
    minHeight: "100vh",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  const heading = {
    textAlign: "center",
    fontSize: "30px",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  return (
    <div style={appStyle}>
      <h1 style={heading}>🎵 Music Player</h1>
      <SearchBar onSearch={handleSearch} />
      <CategoryTabs onSelectCategory={handleCategory} />
      <Playlist songs={filteredSongs} onSelectSong={setCurrentSong} />
      <MusicPlayer song={currentSong} />
    </div>
  );
};

export default App;
