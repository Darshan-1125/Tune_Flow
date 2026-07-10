import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Library from "./pages/Library";
import Favorites from "./pages/Favorites";
import Recent from "./pages/Recent";
import Settings from "./pages/Settings";
import NowPlaying from "./pages/NowPlaying";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import PlayerBar from "./components/PlayerBar";
import { useState,useEffect } from "react";

function App() {
  const [songs, setSongs] = useState([]);
  const [currentSong, setCurrentSong] = useState(null);
  const [audioUrl, setAudioUrl] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [volume, setVolume] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [favorites, setFavorites] = useState(() => {
    const saved =
      localStorage.getItem("favorites");
  
    return saved
      ? JSON.parse(saved)
      : [];
  });

  const [recentSongs, setRecentSongs] = useState([]);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  
  useEffect(() => {
    localStorage.setItem(
      "recentSongs",
      JSON.stringify(recentSongs)
    );
  }, [recentSongs]);

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  return (
    <div className="h-screen overflow-hidden flex flex-col bg-slate-950 text-white bg-[#050816]">

      <Navbar 
       searchTerm={searchTerm}
       setSearchTerm={setSearchTerm}
      />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar/>

        
          <Routes>

          <Route
            path="/"
            element={<Navigate to="/library" />}
          />
        
{/* <Route
  path="/dashboard"
  element={
    <Dashboard
      songs={songs}
      favorites={favorites}
      recentSongs={recentSongs}
      currentSong={currentSong}
    />
  }
/> */}
        
<Route
  path="/library"
  element={
    <Library
      songs={songs}
      setSongs={setSongs}
      currentSong={currentSong}
      setCurrentSong={setCurrentSong}
      setAudioUrl={setAudioUrl}
      setCurrentIndex={setCurrentIndex}
      searchTerm={searchTerm}
      favorites={favorites}
      setFavorites={setFavorites}
      recentSongs={recentSongs}
      setRecentSongs={setRecentSongs}
    />
  }
/>
        
<Route
  path="/favorites"
  element={
    <Favorites
      songs={songs}
      setSongs={setSongs}
      currentSong={currentSong}
      setCurrentSong={setCurrentSong}
      setAudioUrl={setAudioUrl}
      setCurrentIndex={setCurrentIndex}
      searchTerm={searchTerm}
      favorites={favorites}
      setFavorites={setFavorites}
      recentSongs={recentSongs}
      setRecentSongs={setRecentSongs}
    />
  }
/>
        
<Route
  path="/recent"
  element={
    <Recent
      songs={songs}
      setSongs={setSongs}
      currentSong={currentSong}
      setCurrentSong={setCurrentSong}
      setAudioUrl={setAudioUrl}
      setCurrentIndex={setCurrentIndex}
      searchTerm={searchTerm}
      favorites={favorites}
      setFavorites={setFavorites}
      recentSongs={recentSongs}
      setRecentSongs={setRecentSongs}
    />
  }
/>
        
<Route
  path="/settings"
  element={
    <Settings
      songs={songs}
      setSongs={setSongs}
      currentSong={currentSong}
      setCurrentSong={setCurrentSong}
      setAudioUrl={setAudioUrl}
      setCurrentIndex={setCurrentIndex}
      searchTerm={searchTerm}
      favorites={favorites}
      setFavorites={setFavorites}
      recentSongs={recentSongs}
      setRecentSongs={setRecentSongs}
    />
  }
/>
        
<Route
  path="/nowplaying"
  element={
    <NowPlaying
      songs={songs}
      setSongs={setSongs}
      currentSong={currentSong}
      setCurrentSong={setCurrentSong}
      setAudioUrl={setAudioUrl}
      setCurrentIndex={setCurrentIndex}
      searchTerm={searchTerm}
      favorites={favorites}
      setFavorites={setFavorites}
      recentSongs={recentSongs}
      setRecentSongs={setRecentSongs}
    />
  }
/>


        
        </Routes>
        
      </div>

        <PlayerBar
          songs={songs}
          currentSong={currentSong}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          setCurrentSong={setCurrentSong}
          audioUrl={audioUrl}
          setAudioUrl={setAudioUrl}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          currentTime={currentTime}
          setCurrentTime={setCurrentTime}
          duration={duration}
          setDuration={setDuration}
          volume={volume}
          setVolume={setVolume}
          isShuffle={isShuffle}
          setIsShuffle={setIsShuffle}
          isRepeat={isRepeat}
          setIsRepeat={setIsRepeat}
        />


    </div>
  );
}

export default App;