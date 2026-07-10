import { getGradient } from "../utils/albumColors";
import {
  getSongs,
  uploadSong,
  deleteSong,
} from "../api/songApi";

import { useEffect, useState,useRef } from "react";

function MainContent({
  songs,
  setSongs,
  currentSong,
  setCurrentSong,
  setAudioUrl,
  setCurrentIndex,
  searchTerm,
  favorites,
  setFavorites,
  activePage,
  recentSongs,
  setRecentSongs,
  
}) {

  useEffect(() => {
    loadSongs();
  }, []);
  
  useEffect(() => {
    console.log("Songs State:", songs);
  }, [songs]);
  
  const loadSongs = async () => {
    try {
      const data = await getSongs();
      console.log("API Response:", data);
      setSongs(data);
    } catch (error) {
      console.error(error);
    }
  };
  
  const songInputRef = useRef(null);
  const coverInputRef = useRef(null);
  
  // const [songFile, setSongFile] = useState(null);
  // const [coverFile, setCoverFile] = useState(null);
  // const [title, setTitle] = useState("");
  // const [artist, setArtist] = useState("");
  // const [album, setAlbum] = useState("");

  // const handleSongSelect = (e) => {
  //   const file = e.target.files[0];
  
  //   if (!file) return;
  
  //   setSongFile(file);
  
  //   // Store temporarily
  //   songInputRef.current.selectedFile = file;
  
  //   coverInputRef.current.click();
  // };

  // const handleCoverSelect = async (e) => {
  //   const cover = e.target.files[0];
  
  //   const song = songInputRef.current.selectedFile;
  
  //   if (!song) return;
  
  //   const formData = new FormData();
  
  //   formData.append("song", song);
  
  //   if (cover) {
  //     formData.append("cover", cover);
  //   }
  
  //   formData.append(
  //     "title",
  //     song.name.replace(".mp3", "")
  //   );
  
  //   formData.append(
  //     "artist",
  //     "Unknown Artist"
  //   );
  
  //   formData.append(
  //     "album",
  //     "Unknown Album"
  //   );
  
  //   try {
  //     await uploadSong(formData);
  
  //     await loadSongs();
  
  //     alert("Song Uploaded Successfully ✅");
  
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);
  
    try {
      for (const file of files) {
        const formData = new FormData();
  
        formData.append("song", file);
  
        await uploadSong(formData);
      }
  
      await loadSongs();
  
      e.target.value = "";
    } catch (error) {
      console.error(error);
      alert("Upload failed.");
    }
  };

  const filteredSongs = songs.filter((song) =>
    (song.title|| "")
      .toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  const displaySongs =
  activePage === "favorites"
    ? songs.filter((song) =>
        favorites.includes(song.title)
      )
    : activePage === "recent"
    ? recentSongs
    : filteredSongs;

  const toggleFavorite = (songName) => {
    if (favorites.includes(songName)) {
      setFavorites(
        favorites.filter(
          (name) => name !== songName
        )
      );
    } else {
      setFavorites([
        ...favorites,
        songName,
      ]);
    }
  };

  if (activePage === "settings") {

    const totalArtists = new Set(
      songs.map(
        (song) => song.artist || "Unknown Artist"
      )
    ).size;
    
    const totalAlbums = new Set(
      songs.map(
        (song) => song.album || "Unknown Album"
      )
    ).size;
    
    const storageUsed = songs.reduce(
      (total, song) => total + (song.fileSize || 0),
      0
    );
    
    const storageMB = (
      storageUsed /
      (1024 * 1024)
    ).toFixed(2);

    return (
      <div className="flex-1 p-6">
  
        <h2 className="relative left-5 text-3xl font-bold mb-6">
          Settings
        </h2>
        <br />
  
        <div className="space-y-4">
  
          <button
            onClick={() => setFavorites([])}
            className="
              relative left-5
              w-40
              px-4
              py-2
              rounded-lg
              bg-red-500/20
              hover:bg-red-500/40
              transition
            "
          >
            Clear Favorites
          </button>
  
          <button
            onClick={() => setRecentSongs([])}
            className="
              relative left-10
              w-40
              px-4
              py-2
              rounded-lg
              bg-orange-500/20
              hover:bg-orange-500/40
              transition
            "
          >
            Clear Recents
          </button>

          {/* <button
    onClick={async (e) => {
        e.stopPropagation();

        await deleteSong(song._id);

        loadSongs();
    }}
    className="text-red-400 hover:text-red-600"
>
    🗑️
</button> */}
          
        </div>
        <br />
        <div className=" relative left-5  mt-8 space-y-2">
  
          <div className="grid grid-cols-2 gap-5 mt-8">

  <div className="bg-slate-900 rounded-xl p-4 w-120">
    <h3 className="relative left-5 text-slate-400">
      🎵 Songs Uploaded
    </h3>

    <p className="relative left-10 pt-10 text-3xl font-bold ">
      {songs.length}
    </p>
  </div>

  <div className="bg-slate-900 rounded-xl p-4 w-120">
    <h3 className="relative left-5 text-slate-400">
      ❤️ Favorites
    </h3>

    <p className="relative left-10 text-3xl font-bold">
      {favorites.length}
    </p>
  </div>

  <div className="bg-slate-900 rounded-xl p-4 w-120">
    <h3 className="relative left-5 text-slate-400">
      🕒 Recently Played
    </h3>

    <p className="relative left-10 text-3xl font-bold">
      {recentSongs.length}
    </p>
  </div>

  {/* <div className="bg-slate-900 rounded-xl p-4">
    <h3 className="text-slate-400">
      🎤 Artists
    </h3>

    <p className="text-3xl font-bold">
      {totalArtists}
    </p>
  </div> */}

  {/* <div className="bg-slate-900 rounded-xl p-4">
    <h3 className="text-slate-400">
      💿 Albums
    </h3>

    <p className="text-3xl font-bold">
      {totalAlbums}
    </p>
  </div> */}

  <div className="bg-slate-900 rounded-xl w-120">
    <h3 className="relative left-5 text-slate-400">
      💾 Storage Used
    </h3>

    <p className="relative left-10 text-2xl font-bold">
      {storageMB} MB
    </p>
  </div>



<div className="mt-8 bg-slate-900 rounded-xl p-5 w-270 ">

  <h3 className="relative left-5 text-slate-400">
    🎧 Currently Playing
  </h3>

  <p className="relative left-10 text-2xl font-bold mt-2">
    {currentSong
      ? currentSong.title
      : "No Song Playing"}
  </p>

</div>
</div>
  
        </div>
  
      </div>
    );
  }

  if (activePage === "nowplaying") {
    console.log(currentSong);
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8">
  
  {currentSong?.coverPath ? (
  <img
    src={`http://localhost:5050${currentSong.coverPath}`}
    alt={currentSong.title}
    className="
      w-72
      h-72
      rounded-3xl
      object-cover
      shadow-2xl
    "
  />
) : (
  <div
    className={`
      w-72
      h-72
      rounded-3xl
      bg-gradient-to-br
      ${getGradient(currentSong?.title || "Music")}
      flex
      items-center
      justify-center
      text-8xl
      shadow-2xl
    `}
  >
    🎵
  </div>
)}
  
        <h1 className="text-4xl font-bold mt-8">
          {currentSong
            ? currentSong.title
            : "No Song Playing"}
        </h1>
  
        <p className="text-slate-400 mt-2">
          TuneFlow Music Player
        </p>

       

        {/* <button
          onClick={async (e) => {
              e.stopPropagation();

              await deleteSong(song._id);

              loadSongs();
          }}
          className="text-red-400 hover:text-red-600">
            🗑️
        </button>  */}
  
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">

      <h2 className="relative left-5 text-3xl font-bold mb-4">
          {activePage === "favorites"
          ? "Your Favorites"
          : activePage === "recent"
          ? "Recently Played"
          : activePage === "settings"
          ? "Settings"
          : "Your Music Library"}
      </h2>
      

      {activePage === "library" && (
      <label
        onClick={() => songInputRef.current.click()}
        className="
          border-2
          border-dashed
          border-slate-700
          rounded-xl
          h-72
          
          flex
          items-center
          justify-center
          cursor-pointer
          hover:border-violet-500
          transition
        "
      >
        <input
  // ref={songInputRef}
  type="file"
  accept="audio/*"
  hidden
  onChange={handleUpload}
/>

{/* <input
  ref={coverInputRef}
  type="file"
  accept="image/*"
  hidden
  onChange={handleCoverSelect}
/> */}

        Upload Songs Here
      </label>


//       <div className="bg-slate-900 rounded-xl p-6 space-y-4">

//   <div>
//     <label className="block mb-2 font-medium">
//       🎵 Song File
//     </label>

//     <input
//       type="file"
//       accept="audio/*"
//       onChange={(e) =>
//         setSongFile(e.target.files[0])
//       }
//       className="w-full"
//     />
//   </div>

//   <div>
//     <label className="block mb-2 font-medium">
//       🖼 Album Cover
//     </label>

//     <input
//       type="file"
//       accept="image/*"
//       onChange={(e) =>
//         setCoverFile(e.target.files[0])
//       }
//       className="w-full"
//     />
//   </div>

//   <input
//     type="text"
//     placeholder="Song Title"
//     value={title}
//     onChange={(e) => setTitle(e.target.value)}
//     className="w-full rounded-lg bg-slate-800 p-3"
//   />

//   <input
//     type="text"
//     placeholder="Artist"
//     value={artist}
//     onChange={(e) => setArtist(e.target.value)}
//     className="w-full rounded-lg bg-slate-800 p-3"
//   />

//   <input
//     type="text"
//     placeholder="Album"
//     value={album}
//     onChange={(e) => setAlbum(e.target.value)}
//     className="w-full rounded-lg bg-slate-800 p-3"
//   />

//   <button
//     onClick={handleUpload}
//     className="bg-violet-600 hover:bg-violet-700 px-6 py-3 rounded-lg font-semibold"
//   >
//     Upload Song
//   </button>

// </div>



      )}
      <br />

      <div className=" mt-6">


        <h3 className="relative left-5 text-xl font-semibold mb-3">
          {activePage === "favorites"
            ? `Favorites (${displaySongs.length})`
            : activePage === "recent"
            ? `Recent Songs (${displaySongs.length})`
            : `Playlist (${displaySongs.length})`}
        </h3>

        {displaySongs.length === 0 ? (
          <p className="relative left-5 text-slate-400 ">
            No songs found
          </p>
        ) : (
          displaySongs.map((song, index) => {
            console.log("Song:", song);
          
            return (
            
            <div
              key={index}
              className="
                p-3
                mb-2
                bg-slate-900
                rounded-lg
                hover:bg-violet-500/20
                transition-all
                duration-200
                cursor-pointer
              "
              onClick={() => {
                setCurrentSong(song);
              
                setAudioUrl(
                  `http://localhost:5050${song.filePath}`
                );
              
                setCurrentIndex(
                  songs.findIndex(
                    (s) => s._id === song._id
                  )
                );
              
                setRecentSongs((prev) => {
                  const filtered = prev.filter(
                    (s) => s._id !== song._id
                  );
              
                  return [song, ...filtered].slice(0, 20);
                });
              }}
            >
              {/* <button
    onClick={async (e) => {
        e.stopPropagation();
        

        await deleteSong(song._id);
        

        loadSongs();
    }}
    className="text-red-400 hover:text-red-600"
>
    🗑️
</button> */}

              <div className=" flex justify-between items-center">

                <span className="truncate">
                <div className="flex items-center gap-4">

{/* cover image */}

                {song.coverPath ? (
  <img
    src={`http://localhost:5050${song.coverPath}`}
    alt={song.title}
    className="w-10 h-10 rounded-lg object-cover"
  />
) : (
  <div
    className={`
      w-10
      h-10
      rounded-lg
      bg-gradient-to-br
      ${getGradient(song.title)}
      flex
      items-center
      justify-center
    `}
  >
    🎵
  </div>
)}

<span className="truncate">
  {song.title}
</span>

</div>                </span>
<div className="flex items-center gap-4 mr-4">
  <button
    onClick={(e) => {
      e.stopPropagation();
      toggleFavorite(song.title);
    }}
    className="text-xl hover:scale-125 transition"
  >
    {favorites.includes(song.title) ? "❤️" : "🤍"}
  </button>

  {activePage === "library" && (
    <button
      onClick={async (e) => {
        e.stopPropagation();
        await deleteSong(song._id);
        loadSongs();
      }}
      className="text-red-400 hover:text-red-600 text-lg"
    >
      🗑️
    </button>
  )}
</div>
              </div>
            </div>
                    );
                  })
        )}

      </div>

    </div>
  );
}

export default MainContent;