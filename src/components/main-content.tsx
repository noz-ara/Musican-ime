"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Play, Heart, MoreHorizontal, Plus, Clock, Music } from "lucide-react"

export function MainContent() {
  const [activeTab, setActiveTab] = useState("home")

  const featuredAlbums = [
    {
      id: 1,
      title: "Neon Dreams",
      artist: "Synthwave Collective",
      image: "/anime-neon-album-cover.jpg",
      color: "from-pink-500 to-purple-600",
      tracks: 12,
      duration: "45:23",
    },
    {
      id: 2,
      title: "Cherry Blossom Beats",
      artist: "Tokyo Lofi",
      image: "/cherry-blossom-anime-music.jpg",
      color: "from-green-400 to-blue-500",
      tracks: 8,
      duration: "32:15",
    },
    {
      id: 3,
      title: "Digital Sakura",
      artist: "Pixel Hearts",
      image: "/digital-sakura-anime-art.jpg",
      color: "from-yellow-400 to-orange-500",
      tracks: 10,
      duration: "38:47",
    },
    {
      id: 4,
      title: "Midnight City",
      artist: "Cyber Dreams",
      image: "/cyberpunk-anime-city.jpg",
      color: "from-purple-500 to-pink-500",
      tracks: 15,
      duration: "52:30",
    },
  ]

  const recentlyPlayed = [
    {
      id: 1,
      title: "Starlight Melody",
      artist: "Luna Voice",
      duration: "3:45",
      album: "Celestial Sounds",
      liked: true,
    },
    { id: 2, title: "Electric Dreams", artist: "Neon Pulse", duration: "4:12", album: "Cyber Nights", liked: false },
    { id: 3, title: "Sakura Rain", artist: "Peaceful Moments", duration: "2:58", album: "Spring Vibes", liked: true },
    { id: 4, title: "Digital Love", artist: "Cyber Romance", duration: "3:33", album: "Virtual Hearts", liked: false },
  ]

  const userPlaylists = [
    {
      id: 1,
      name: "Anime Vibes",
      description: "The best anime-inspired tracks",
      tracks: 47,
      duration: "3h 12m",
      image: "/anime-neon-album-cover.jpg",
      isPublic: true,
    },
    {
      id: 2,
      name: "Lofi Study Session",
      description: "Perfect for coding and studying",
      tracks: 23,
      duration: "1h 45m",
      image: "/cherry-blossom-anime-music.jpg",
      isPublic: false,
    },
    {
      id: 3,
      name: "Synthwave Dreams",
      description: "Retro-futuristic soundscapes",
      tracks: 35,
      duration: "2h 28m",
      image: "/cyberpunk-anime-city.jpg",
      isPublic: true,
    },
  ]

  const topTracks = [
    { id: 1, title: "Neon Genesis", artist: "Evangelion Beats", plays: "2.1M", duration: "4:23", trending: true },
    { id: 2, title: "One Piece Dreams", artist: "Grand Line Music", plays: "1.8M", duration: "3:45", trending: true },
    { id: 3, title: "Attack on Synth", artist: "Titan Sounds", plays: "1.5M", duration: "5:12", trending: false },
    { id: 4, title: "Demon Slayer Beats", artist: "Tanjiro Tracks", plays: "1.3M", duration: "3:58", trending: true },
    { id: 5, title: "My Hero Melody", artist: "Plus Ultra Music", plays: "1.1M", duration: "4:07", trending: false },
  ]

  return (
    <main className="flex-1 overflow-y-auto relative z-10">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full">
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm border-b border-border z-10">
          <TabsList className="grid w-full grid-cols-4 max-w-md mx-6 mt-4 fade-in-scale">
            <TabsTrigger value="home">Home</TabsTrigger>
            <TabsTrigger value="library">Library</TabsTrigger>
            <TabsTrigger value="playlists">Playlists</TabsTrigger>
            <TabsTrigger value="charts">Charts</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="home" className="p-6 space-y-8 mt-0">
          {/* Hero Section */}
          <section className="relative slide-in-up">
            <Card className="dreamy-card hover-lift overflow-hidden">
              <CardContent className="p-8">
                <div className="flex items-center gap-6">
                  <div className="relative">
                    <img
                      src="/anime-music-hero-album.jpg"
                      alt="Featured Album"
                      className="w-40 h-40 rounded-lg shadow-lg pulse-glow"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-lg" />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-muted-foreground uppercase tracking-wide">Featured Album</p>
                      <h2 className="text-4xl font-bold text-balance">Anime Dreams Collection</h2>
                      <p className="text-lg text-muted-foreground">The best of anime-inspired music</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground hover-glow">
                        <Play className="h-5 w-5 mr-2" />
                        Play Now
                      </Button>
                      <Button variant="outline" size="lg" className="hover-glow bg-transparent">
                        <Heart className="h-5 w-5 mr-2" />
                        Save
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Featured Albums */}
          <section className="slide-in-up stagger-2">
            <h3 className="text-2xl font-bold mb-6">Featured Albums</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {featuredAlbums.map((album, index) => (
                <Card
                  key={album.id}
                  className={`dreamy-card hover-lift transition-all duration-300 cursor-pointer overflow-hidden fade-in-scale stagger-${index + 1}`}
                >
                  <CardContent className="p-4">
                    <div className="relative mb-4">
                      <img
                        src={album.image || "/placeholder.svg"}
                        alt={album.title}
                        className="w-full aspect-square rounded-lg object-cover transition-transform group-hover:scale-105 breathing"
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-t ${album.color} opacity-0 group-hover:opacity-20 transition-opacity rounded-lg`}
                      />
                      <Button
                        size="sm"
                        className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90 sparkle"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                    <h4 className="font-semibold text-balance">{album.title}</h4>
                    <p className="text-sm text-muted-foreground">{album.artist}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {album.tracks} tracks • {album.duration}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* Recently Played */}
          <section className="slide-in-up stagger-3">
            <h3 className="text-2xl font-bold mb-6">Recently Played</h3>
            <Card className="dreamy-card">
              <CardContent className="p-0">
                {recentlyPlayed.map((track, index) => (
                  <div
                    key={track.id}
                    className={`flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors group cursor-pointer hover-lift fade-in-scale stagger-${index + 1}`}
                  >
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center dreamy-drift">
                      <Play className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium">{track.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {track.artist} • {track.album}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={track.liked ? "text-red-500" : "text-muted-foreground"}
                    >
                      <Heart className={`h-4 w-4 ${track.liked ? "fill-current sparkle" : ""}`} />
                    </Button>
                    <div className="text-sm text-muted-foreground">{track.duration}</div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>

        <TabsContent value="library" className="p-6 space-y-8 mt-0">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Your Library</h3>
              <Button variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                Add Music
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
                <CardContent className="p-6 text-center">
                  <Heart className="h-12 w-12 mx-auto mb-4 text-red-500" />
                  <h4 className="font-semibold mb-2">Liked Songs</h4>
                  <p className="text-sm text-muted-foreground mb-4">127 songs</p>
                  <Button className="w-full">
                    <Play className="h-4 w-4 mr-2" />
                    Play All
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20">
                <CardContent className="p-6 text-center">
                  <Clock className="h-12 w-12 mx-auto mb-4 text-accent" />
                  <h4 className="font-semibold mb-2">Recently Added</h4>
                  <p className="text-sm text-muted-foreground mb-4">23 songs</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Play className="h-4 w-4 mr-2" />
                    Play Recent
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-secondary/10 to-accent/10 border-secondary/20">
                <CardContent className="p-6 text-center">
                  <Music className="h-12 w-12 mx-auto mb-4 text-secondary" />
                  <h4 className="font-semibold mb-2">Downloaded</h4>
                  <p className="text-sm text-muted-foreground mb-4">45 songs</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Play className="h-4 w-4 mr-2" />
                    Play Offline
                  </Button>
                </CardContent>
              </Card>
            </div>
          </section>
        </TabsContent>

        <TabsContent value="playlists" className="p-6 space-y-8 mt-0">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Your Playlists</h3>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Create Playlist
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userPlaylists.map((playlist) => (
                <Card key={playlist.id} className="group hover:bg-card/80 transition-all duration-300 cursor-pointer">
                  <CardContent className="p-4">
                    <div className="relative mb-4">
                      <img
                        src={playlist.image || "/placeholder.svg"}
                        alt={playlist.name}
                        className="w-full aspect-square rounded-lg object-cover transition-transform group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg" />
                      <Button
                        size="sm"
                        className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary hover:bg-primary/90"
                      >
                        <Play className="h-4 w-4" />
                      </Button>
                    </div>
                    <h4 className="font-semibold text-balance">{playlist.name}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{playlist.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {playlist.tracks} tracks • {playlist.duration}
                      </span>
                      <span
                        className={`px-2 py-1 rounded-full ${playlist.isPublic ? "bg-green-500/20 text-green-400" : "bg-gray-500/20 text-gray-400"}`}
                      >
                        {playlist.isPublic ? "Public" : "Private"}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </TabsContent>

        <TabsContent value="charts" className="p-6 space-y-8 mt-0">
          <section>
            <h3 className="text-2xl font-bold mb-6">Top Anime Tracks</h3>
            <Card>
              <CardContent className="p-0">
                {topTracks.map((track, index) => (
                  <div
                    key={track.id}
                    className="flex items-center gap-4 p-4 hover:bg-muted/50 transition-colors group cursor-pointer"
                  >
                    <div className="w-8 text-center">
                      <span className={`text-lg font-bold ${index < 3 ? "text-primary" : "text-muted-foreground"}`}>
                        {index + 1}
                      </span>
                    </div>
                    <div className="w-12 h-12 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center">
                      <Play className="h-5 w-5 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{track.title}</h4>
                        {track.trending && (
                          <span className="px-2 py-1 text-xs bg-red-500/20 text-red-400 rounded-full">Trending</span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{track.artist}</p>
                    </div>
                    <div className="text-sm text-muted-foreground">{track.plays} plays</div>
                    <div className="text-sm text-muted-foreground">{track.duration}</div>
                    <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </section>
        </TabsContent>
      </Tabs>

      <div className="fixed inset-0 pointer-events-none z-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 rounded-full dreamy-drift"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `linear-gradient(45deg, var(--color-primary), var(--color-secondary))`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${6 + Math.random() * 4}s`,
              opacity: 0.3,
            }}
          />
        ))}
      </div>
    </main>
  )
}
