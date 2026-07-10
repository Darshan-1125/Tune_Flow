function Dashboard({
    songs = [],
    favorites = [],
    recentSongs = [],
    currentSong,
  }) {
    const totalDuration = songs.reduce(
      (sum, song) => sum + (song.duration || 0),
      0
    );
  
    const minutes = Math.floor(totalDuration / 60);
    const seconds = totalDuration % 60;
  
    return (
      <div className="flex-1 p-8 text-white">
  
        <h1 className="text-4xl font-bold mb-8">
          📊 TuneFlow Dashboard
        </h1>
  
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
  
          <div className="bg-slate-900 rounded-xl p-6">
            <h2 className="text-slate-400">🎵 Songs</h2>
            <p className="text-4xl font-bold">
              {songs.length}
            </p>
          </div>
  
          <div className="bg-slate-900 rounded-xl p-6">
            <h2 className="text-slate-400">❤️ Favorites</h2>
            <p className="text-4xl font-bold">
              {favorites.length}
            </p>
          </div>
  
          <div className="bg-slate-900 rounded-xl p-6">
            <h2 className="text-slate-400">🕒 Recent</h2>
            <p className="text-4xl font-bold">
              {recentSongs.length}
            </p>
          </div>
  
          <div className="bg-slate-900 rounded-xl p-6">
            <h2 className="text-slate-400">⏱ Duration</h2>
            <p className="text-2xl font-bold">
              {minutes}m {seconds}s
            </p>
          </div>
  
        </div>
  
        <div className="mt-8 bg-slate-900 rounded-xl p-6">
  
          <h2 className="text-2xl font-bold mb-3">
            🎧 Now Playing
          </h2>
  
          <p className="text-lg">
            {currentSong
              ? currentSong.title
              : "No song playing"}
          </p>
  
        </div>
  
      </div>
    );
  }
  
  export default Dashboard;