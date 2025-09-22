import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { MainContent } from "@/components/main-content"
import { MusicPlayer } from "@/components/music-player"
import { AudioVisualizer } from "@/components/audio-visualizer"
import { DreamyBackground } from "@/components/dreamy-background"

export default function HomePage() {
  return (
    <div className="flex h-screen bg-background text-foreground relative">
      <DreamyBackground />

      {/* Sidebar */}
      <div className="slide-in-left">
        <Sidebar />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col slide-in-up">
        <Header />
        <MainContent />

        {/* Audio Visualizer */}
        <div className="h-20 bg-card/50 backdrop-blur-sm border-t border-border">
          <AudioVisualizer />
        </div>

        {/* Music Player */}
        <MusicPlayer />
      </div>
    </div>
  )
}
