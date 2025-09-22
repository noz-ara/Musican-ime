"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search, Bell, Settings } from "lucide-react"

export function Header() {
  return (
    <header className="h-16 bg-card/30 backdrop-blur-sm border-b border-border px-6 flex items-center justify-between">
      {/* Search Bar */}
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search for songs, artists, or albums..."
          className="pl-10 bg-input/50 border-border focus:ring-primary"
        />
      </div>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="hover:bg-accent/20">
          <Bell className="h-4 w-4" />
        </Button>
        <Button variant="ghost" size="sm" className="hover:bg-accent/20">
          <Settings className="h-4 w-4" />
        </Button>
        <Avatar className="h-8 w-8 ring-2 ring-primary/20">
          <AvatarImage src="/anime-avatar.png" />
          <AvatarFallback className="bg-primary text-primary-foreground">AB</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}
