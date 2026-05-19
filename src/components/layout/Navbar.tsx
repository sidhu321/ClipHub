import Link from "next/link";
import { Search, Video, Bell, User, Menu, Home, Compass, PlaySquare, Clock, ThumbsUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-background border-b border-border/40 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-lg">
              <Video className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight hidden sm:inline-block">
              Clip<span className="text-primary">Connect</span>
            </span>
          </Link>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl hidden md:flex items-center gap-2">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search videos..." 
              className="pl-10 w-full bg-muted/30 focus-visible:ring-primary h-10 rounded-full"
            />
          </div>
          <Button variant="secondary" size="sm" className="rounded-full px-6">
            Search
          </Button>
        </div>

        {/* User Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/upload">
            <Button variant="ghost" size="icon" className="rounded-full text-primary hover:text-primary hover:bg-primary/10">
              <Video className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="rounded-full relative hidden sm:flex">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background"></span>
          </Button>
          <Link href="/auth/login">
            <Avatar className="h-9 w-9 border-2 border-primary/20 hover:border-primary transition-colors cursor-pointer">
              <AvatarImage src="https://picsum.photos/seed/u1/100/100" />
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </nav>
  );
}