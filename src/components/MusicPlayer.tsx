import { useState, useRef, useEffect } from 'react';

const TRACKS = [
  { id: 1, title: "SECTOR_01_OVERRIDE", artist: "AI_CONSTRUCT_ALPHA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" },
  { id: 2, title: "NEURAL_DECAY", artist: "AI_CONSTRUCT_BETA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" },
  { id: 3, title: "VOID_TRANSMISSION", artist: "AI_CONSTRUCT_GAMMA", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(e => console.error("Playback failed:", e));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const playNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const playPrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      audioRef.current.currentTime = percentage * audioRef.current.duration;
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-black p-4 sm:px-6 sm:py-4">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onEnded={playNext}
        onTimeUpdate={handleTimeUpdate}
      />
      
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Track Info */}
        <div className="flex items-center gap-4 w-full sm:w-1/3 border-2 border-[#0ff] p-2">
          <div className="w-12 h-12 bg-[#f0f] flex items-center justify-center relative overflow-hidden">
            {isPlaying ? (
              <div className="absolute inset-0 flex items-end justify-center gap-1 p-1">
                <div className="w-2 h-full bg-black animate-[bounce_0.5s_infinite_0ms]"></div>
                <div className="w-2 h-1/2 bg-black animate-[bounce_0.7s_infinite_200ms]"></div>
                <div className="w-2 h-3/4 bg-black animate-[bounce_0.6s_infinite_400ms]"></div>
              </div>
            ) : (
              <div className="w-full h-full bg-black border-4 border-[#f0f]"></div>
            )}
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-[#0ff] font-digital text-sm truncate uppercase">
              {currentTrack.title}
            </span>
            <span className="text-[#f0f] text-xs font-sans truncate uppercase">
              SRC: {currentTrack.artist}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col items-center w-full sm:w-1/3 gap-3">
          <div className="flex items-center gap-4">
            <button onClick={playPrev} className="px-3 py-1 border-2 border-[#0ff] text-[#0ff] font-digital hover:bg-[#0ff] hover:text-black transition-colors cursor-pointer">
              &lt;&lt;
            </button>
            <button 
              onClick={togglePlay} 
              className="px-4 py-2 border-2 border-[#f0f] text-[#f0f] font-digital hover:bg-[#f0f] hover:text-black transition-colors cursor-pointer glitch-text"
            >
              {isPlaying ? 'HALT' : 'EXEC'}
            </button>
            <button onClick={playNext} className="px-3 py-1 border-2 border-[#0ff] text-[#0ff] font-digital hover:bg-[#0ff] hover:text-black transition-colors cursor-pointer">
              &gt;&gt;
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full flex items-center gap-2">
            <span className="text-[#0ff] text-xs font-digital">POS</span>
            <div 
              className="flex-1 h-4 border-2 border-[#0ff] bg-black cursor-pointer relative"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-[#f0f]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Volume */}
        <div className="hidden sm:flex items-center justify-end gap-2 w-1/3 border-2 border-[#f0f] p-2">
          <span className="text-[#f0f] text-xs font-digital">AMP</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-24 h-2 bg-black border-2 border-[#0ff] appearance-none cursor-pointer accent-[#f0f]"
          />
        </div>
      </div>
    </div>
  );
}
