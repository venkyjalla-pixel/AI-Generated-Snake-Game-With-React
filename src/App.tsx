import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-[#0ff] font-sans selection:bg-[#f0f]/50 flex flex-col relative crt tear-effect overflow-hidden">
      <div className="absolute inset-0 static-bg z-50"></div>
      <div className="scanline"></div>

      {/* Header */}
      <header className="w-full py-4 px-6 border-b-4 border-[#f0f] flex justify-between items-center z-10 bg-black">
        <h1 className="text-xl md:text-3xl font-digital text-[#0ff] glitch-text tracking-widest">
          SYS.OP // PROTOCOL_SNAKE
        </h1>
        <div className="text-[#f0f] font-digital text-xs md:text-sm animate-pulse border-2 border-[#f0f] px-2 py-1">
          UPLINK: ACTIVE
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-4 z-10 pb-40">
        <SnakeGame />
      </main>

      {/* Fixed Bottom Music Player */}
      <div className="fixed bottom-0 left-0 right-0 z-40 border-t-4 border-[#0ff] bg-black">
        <MusicPlayer />
      </div>
    </div>
  );
}
