"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Card } from "@/components/ui/card"
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Shuffle, Heart, Maximize2 } from "lucide-react"

interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  artwork: string
  audioUrl: string
}

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(75)
  const [isMuted, setIsMuted] = useState(false)
  const [isRepeat, setIsRepeat] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [isLiked, setIsLiked] = useState(false)

  const audioRef = useRef<HTMLAudioElement>(null)

  // Sample track data
  const currentTrack: Track = {
    id: "1",
    title: "Neon Dreams",
    artist: "Synthwave Collective",
    album: "Digital Nights",
    duration: 245, // 4:05 in seconds
    artwork: "/anime-neon-album-cover.jpg",
    audioUrl: "/placeholder-audio.mp3", // This would be a real audio file
  }

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateTime = () => setCurrentTime(audio.currentTime)
    const updateDuration = () => setDuration(audio.duration)

    audio.addEventListener("timeupdate", updateTime)
    audio.addEventListener("loadedmetadata", updateDuration)
    audio.addEventListener("ended", handleTrackEnd)

    return () => {
      audio.removeEventListener("timeupdate", updateTime)
      audio.removeEventListener("loadedmetadata", updateDuration)
      audio.removeEventListener("ended", handleTrackEnd)
    }
  }, [])

  const handleTrackEnd = () => {
    if (isRepeat) {
      audioRef.current?.play()
    } else {
      setIsPlaying(false)
      setCurrentTime(0)
    }
  }

  const togglePlayPause = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  const handleSeek = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newTime = value[0]
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const handleVolumeChange = (value: number[]) => {
    const audio = audioRef.current
    if (!audio) return

    const newVolume = value[0]
    setVolume(newVolume)
    audio.volume = newVolume / 100
    setIsMuted(newVolume === 0)
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isMuted) {
      audio.volume = volume / 100
      setIsMuted(false)
    } else {
      audio.volume = 0
      setIsMuted(true)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  return (
    <>
      {/* Hidden audio element */}
      <audio ref={audioRef} src={currentTrack.audioUrl} preload="metadata" />

      {/* Music Player UI */}
      <Card className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border rounded-none z-50">
        <div className="px-4 py-3">
          {/* Progress Bar */}
          <div className="mb-3">
            <Slider
              value={[currentTime]}
              max={duration || 100}
              step={1}
              onValueChange={handleSeek}
              className="w-full cursor-pointer"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {/* Track Info */}
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <div className="relative group">
                <img
                  src={currentTrack.artwork || "/placeholder.svg"}
                  alt={currentTrack.title}
                  className="w-14 h-14 rounded-lg object-cover shadow-lg"
                />
                <div className="absolute inset-0 bg-black/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="font-semibold text-foreground truncate">{currentTrack.title}</h4>
                <p className="text-sm text-muted-foreground truncate">{currentTrack.artist}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsLiked(!isLiked)}
                className={`${isLiked ? "text-red-500 hover:text-red-600" : "text-muted-foreground hover:text-foreground"}`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              </Button>
            </div>

            {/* Player Controls */}
            <div className="flex items-center gap-2 mx-8">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsShuffle(!isShuffle)}
                className={`${isShuffle ? "text-primary" : "text-muted-foreground"} hover:text-foreground`}
              >
                <Shuffle className="h-4 w-4" />
              </Button>

              <Button variant="ghost" size="sm" className="hover:text-foreground">
                <SkipBack className="h-5 w-5" />
              </Button>

              <Button
                onClick={togglePlayPause}
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full w-12 h-12 pulse-glow"
              >
                {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
              </Button>

              <Button variant="ghost" size="sm" className="hover:text-foreground">
                <SkipForward className="h-5 w-5" />
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsRepeat(!isRepeat)}
                className={`${isRepeat ? "text-primary" : "text-muted-foreground"} hover:text-foreground`}
              >
                <Repeat className="h-4 w-4" />
              </Button>
            </div>

            {/* Volume Controls */}
            <div className="flex items-center gap-2 flex-1 justify-end">
              <Button variant="ghost" size="sm" className="hover:text-foreground">
                <Maximize2 className="h-4 w-4" />
              </Button>

              <Button variant="ghost" size="sm" onClick={toggleMute} className="hover:text-foreground">
                {isMuted || volume === 0 ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </Button>

              <div className="w-24">
                <Slider
                  value={[isMuted ? 0 : volume]}
                  max={100}
                  step={1}
                  onValueChange={handleVolumeChange}
                  className="cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Floating anime particles */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
          <div className="absolute top-2 left-1/4 w-2 h-2 bg-primary/30 rounded-full pixel-dance" />
          <div
            className="absolute top-1 right-1/3 w-1.5 h-1.5 bg-accent/40 rounded-full pixel-dance"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute bottom-2 left-1/2 w-2.5 h-2.5 bg-secondary/25 rounded-full pixel-dance"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </Card>
    </>
  )
}
