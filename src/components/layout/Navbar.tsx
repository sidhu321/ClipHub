"use client";

import Link from "next/link";
import { Search, Video, Bell, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-black border-b border-zinc-900 shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden text-white hover:bg-zinc-900">
            <Menu className="h-6 w-6" />
          </Button>
          <Link href="/" className="hub-logo">
            <span className="text-white">CLIP</span>
            <span className="hub-logo-box shadow-[0_0_15px_rgba(255,153,0,0.4)]">HUB</span>
          </Link>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl hidden md:flex items-center gap-0 group">
          <div className="relative w-full">
            <Input 
              placeholder="SEARCH VIDEOS..." 
              className="pl-4 w-full bg-zinc-900 border-zinc-800 text-white focus-visible:ring-primary h-11 rounded-l-sm rounded-r-none font-black italic tracking-tighter border-r-0 placeholder:text-zinc-700 transition-all focus:bg-black"
            />
          </div>
          <Button variant="secondary" className="bg-primary hover:bg-primary/90 text-primary-foreground border-none h-11 px-8 rounded-l-none rounded-sm font-black uppercase italic transition-transform active:scale-95 shadow-[0_0_20px_rgba(255,153,0,0.2)]">
            <Search className="h-5 w-5" />
          </Button>
        </div>

        {/* User Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/upload">
            <Button variant="ghost" size="icon" className="rounded-sm text-white hover:text-primary hover:bg-zinc-900 transition-colors">
              <Video className="h-6 w-6" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="rounded-sm text-white relative hidden sm:flex hover:bg-zinc-900 transition-colors">
            <Bell className="h-6 w-6" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
          </Button>
          <Link href="/auth/login">
            <div className="h-10 w-10 rounded-sm border-2 border-zinc-800 hover:border-primary transition-all cursor-pointer overflow-hidden bg-zinc-900 flex items-center justify-center group">
               <User className="h-6 w-6 text-white group-hover:text-primary transition-colors" />
            </div>
          </Link>
        </div>
      </div>
    </nav>
  );
}
