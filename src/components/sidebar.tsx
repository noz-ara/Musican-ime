"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Home, Search, Library, Heart, PlusCircle, ChevronLeft, ChevronRight } from "lucide-react"

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    { icon: Home, label: "Home", active: true },
    { icon: Search, label: "Search" },
    { icon: Library, label: "Your Library" },
  ]

  const libraryItems = [
    { icon: Heart, label: "Liked Songs" },
    { icon: PlusCircle, label: "Create Playlist" },
  ]

  return (
    <Card
      className={`${isCollapsed ? "w-16" : "w-64"} h-full rounded-none border-r border-border bg-sidebar transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="p-4 border-b border-sidebar-border flex items-center justify-between">
        {!isCollapsed && <h1 className="text-xl font-bold anime-gradient bg-clip-text text-transparent">AnimeBeats</h1>}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="hover:bg-sidebar-accent"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <div className="p-4 space-y-2">
        {menuItems.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? "default" : "ghost"}
            className={`w-full justify-start gap-3 ${item.active ? "bg-sidebar-primary text-sidebar-primary-foreground" : "hover:bg-sidebar-accent"}`}
          >
            <item.icon className="h-5 w-5 flex-shrink-0" />
            {!isCollapsed && <span>{item.label}</span>}
          </Button>
        ))}
      </div>

      {/* Library Section */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <h3 className="text-sm font-semibold text-sidebar-foreground mb-3">Your Library</h3>
          <div className="space-y-2">
            {libraryItems.map((item) => (
              <Button key={item.label} variant="ghost" className="w-full justify-start gap-3 hover:bg-sidebar-accent">
                <item.icon className="h-4 w-4 flex-shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Floating Anime Elements */}
      <div className="flex-1 relative overflow-hidden">
        <div className="absolute bottom-4 right-4 w-8 h-8 bg-primary/20 rounded-full float-animation" />
        <div
          className="absolute bottom-12 left-4 w-6 h-6 bg-accent/30 rounded-full float-animation"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute bottom-20 right-2 w-4 h-4 bg-secondary/25 rounded-full float-animation"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </Card>
  )
}
