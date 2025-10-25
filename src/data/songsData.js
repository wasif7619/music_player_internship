// songsData.js
import skylineCover from "../assets/covers/skyline.jpg";
import midnightCover from "../assets/covers/midnight.jpg";
import skylineAudio from "../assets/songs/skyline.mp3";
import midnightAudio from "../assets/songs/midnight.mp3";

const songsData = [
  {
    id: 1,
    title: "Skyline Dreams",
    artist: "Nova",
    category: "Pop",
    src: skylineAudio,
    cover: skylineCover,
  },
  {
    id: 2,
    title: "Midnight Drive",
    artist: "RetroWave",
    category: "Electronic",
    src: midnightAudio,
    cover: midnightCover,
  },
];

export default songsData;
