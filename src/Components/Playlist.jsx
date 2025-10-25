import React from "react";

const Playlist = ({ songs, onSelectSong }) => {
  const gridStyle = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  };

  const cardStyle = {
    backgroundColor: "#1f1f1f",
    borderRadius: "12px",
    padding: "10px",
    cursor: "pointer",
    transition: "0.3s",
  };

  const imgStyle = {
    width: "100%",
    height: "120px",
    borderRadius: "8px",
    objectFit: "cover",
  };

  const titleStyle = {
    marginTop: "8px",
    fontWeight: "600",
  };

  const artistStyle = {
    color: "#aaa",
    fontSize: "14px",
  };

  return (
    <div style={gridStyle}>
      {songs.map((song) => (
        <div
          key={song.id}
          style={cardStyle}
          onClick={() => onSelectSong(song)}
          onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#333")}
          onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#1f1f1f")}
        >
          <img src={song.cover} alt={song.title} style={imgStyle} />
          <h4 style={titleStyle}>{song.title}</h4>
          <p style={artistStyle}>{song.artist}</p>
        </div>
      ))}
    </div>
  );
};

export default Playlist;
