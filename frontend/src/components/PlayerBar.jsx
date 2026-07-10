import { useRef } from "react";
import { useEffect } from "react";
import { getGradient } from "../utils/albumColors";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Shuffle,
  Repeat,
} from "lucide-react";

function PlayerBar({
  currentSong,
  audioUrl,
  setAudioUrl,
  isPlaying,
  setIsPlaying,
  currentTime,
  setCurrentTime,
  duration,
  setDuration,
  songs,
  currentIndex,
  setCurrentIndex,
  setCurrentSong,
  volume,
  setVolume,
  isShuffle,
  setIsShuffle,
  isRepeat,
  setIsRepeat,
}) {
  const audioRef = useRef(null);

  useEffect(() => {
    if (
      audioRef.current &&
      audioUrl
    ) {
      audioRef.current.play();
    }
  }, [audioUrl]);

  const togglePlay = async () => {
    if (!audioRef.current || !audioUrl) return;

    try {
      if (audioRef.current.paused) {
        await audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    } catch (error) {
      console.error(error);
    }
  };

  const formatTime = (time) => {
    if (!time) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  const playPrevious = () => {
    if (songs.length === 0) return;

    const newIndex =
      currentIndex === 0
        ? songs.length - 1
        : currentIndex - 1;

    setCurrentIndex(newIndex);
    setCurrentSong(songs[newIndex]);
    setAudioUrl(
      `http://localhost:5050${songs[newIndex].filePath}`

    );
  };

  const playNext = () => {
  if (!songs.length) return;

  let nextIndex;

  if (isShuffle) {
    do {
      nextIndex = Math.floor(
        Math.random() * songs.length
      );
    } while (
      songs.length > 1 &&
      nextIndex === currentIndex
    );
  } else {
    nextIndex =
      (currentIndex + 1) % songs.length;
  }

  setCurrentIndex(nextIndex);
  setCurrentSong(songs[nextIndex]);

  setAudioUrl(
    `http://localhost:5050${songs[nextIndex].filePath}`
    
  );
};

  const handleSeek = (e) => {
    const seekTime = Number(e.target.value);
  
    audioRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const handleVolume = (e) => {
    const newVolume = Number(e.target.value);
  
    setVolume(newVolume);
  
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
  };


  console.log(currentSong);
  return (
    <div className=" relative h-32 border-t border-slate-800 bg-slate-900/80 backdrop-blur-lg flex items-center justify-between px-8 shadow-[0_0_30px_rgba(139,92,246,0.15)] " >

      {/* Song Name */}
      <div className="absolute left-10 bottom-12 w-1/3 flex items-center gap-4">


      {currentSong?.coverPath ? (
  <img
    src={`http://localhost:5050${currentSong.coverPath}`}
    alt={currentSong.title}
    className="w-16 h-16 rounded-xl object-cover"
  />
) : (
  <div className="w-16 h-16 rounded-xl flex items-center justify-center bg-orange-500">
    🎵
  </div>
)}



  



      <div className=" flex flex-col overflow-hidden">

            <span className="font-semibold truncate">
              {currentSong
                ? currentSong.title
                : "No song selected"}
            </span>

            <span className="text-sm text-slate-400">
              TuneFlow Player
            </span>

            </div>

        </div>

      {/* Controls */}
      <div className="absolute left-140 right-0 bottom-14 flex items-center justify-center gap-7 w-1/3 -mt-6">

      <Shuffle
        size={23}
        onClick={() =>
            setIsShuffle((prev) => !prev)
        }
        className={`cursor-pointer ${
          isShuffle
            ? "text-violet-400"
            : ""
        }`}
      />
        <SkipBack
          size={32}
          className="cursor-pointer hover:text-violet-400 hover:scale-110 transition-all duration-200"
          onClick={playPrevious}
        />


        <button onClick={togglePlay}>
          {isPlaying ? (
            <Pause
              size={36}
              className="cursor-pointer hover:text-violet-400 hover:scale-110 transition-all duration-200"
            />
          ) : (
            <Play
              size={36}
              className="cursor-pointer hover:text-violet-400 hover:scale-110 transition-all duration-200"
            />
          )}
        </button>


        <SkipForward
          size={32}
          className="cursor-pointer hover:text-violet-400 hover:scale-110 transition-all duration-200"
          onClick={playNext}
        />
        
        <Repeat
  size={24}
  onClick={() =>
    setIsRepeat((prev) => !prev)
  }
  className={`cursor-pointer ${
    isRepeat
      ? "text-violet-400"
      : ""
  }`}
/>

      </div>

      {/* Status */}
      <div className="absolute right-9 bottom-16 w-1/3 flex justify-end items-center gap-2 -mt-6 ">

        <Volume2 size={20} />
          
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={handleVolume}
          className="w-24 accent-violet-500 cursor-pointer"
        />

      </div>

      {/* Progress Bar */}
      <div className="absolute left-11 right-9 bottom-6 flex items-center gap-3 px-8">

        <span className="text-xs text-slate-400">
          {formatTime(currentTime)}
        </span>

        <input
          type="range"
          min="0"
          max={Math.floor(duration) || 0}
          value={currentTime}
          onChange={handleSeek}
          className="flex-1 accent-violet-500 cursor-pointer"
        />

        <span className="text-xs text-slate-400">
          {formatTime(duration)}
        </span>

      </div>

      {/* Audio */}
      <audio
        ref={audioRef}
        src={audioUrl || undefined}
        onEnded={() => {
            if (isRepeat && audioRef.current) {
              audioRef.current.currentTime = 0;
          
              audioRef.current
                .play()
                .catch(console.error);
          
              return;
            }
          
            playNext();
          }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onTimeUpdate={() =>
          setCurrentTime(audioRef.current.currentTime)
        }
        onLoadedMetadata={() =>
          setDuration(audioRef.current.duration)
        }
      />

    </div>
  );
}

export default PlayerBar;