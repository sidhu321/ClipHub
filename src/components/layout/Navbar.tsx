import Link from "next/link";
import { Search, Video, Bell, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-black border-b border-white/10">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden text-white">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-black tracking-tighter text-white">
              CLIP
            </span>
            <span className="ml-1 bg-primary text-primary-foreground px-2 py-0.5 rounded-md text-2xl font-black tracking-tighter">
              HUB
            </span>
          </Link>
        </div>

        {/* Search */}
        <div className="flex-1 max-w-2xl hidden md:flex items-center gap-0">
          <div className="relative w-full">
            <Input 
              placeholder="Search videos..." 
              className="pl-4 w-full bg-zinc-900 border-zinc-800 text-white focus-visible:ring-primary h-10 rounded-l-md rounded-r-none"
            />
          </div>
          <Button variant="secondary" className="bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700 h-10 px-6 rounded-l-none rounded-r-md">
            <Search className="h-4 w-4" />
          </Button>
        </div>

        {/* User Controls */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/upload">
            <Button variant="ghost" size="icon" className="rounded-full text-white hover:text-primary hover:bg-white/5">
              <Video className="h-5 w-5" />
            </Button>
          </Link>
          <Button variant="ghost" size="icon" className="rounded-full text-white relative hidden sm:flex hover:bg-white/5">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full border-2 border-black"></span>
          </Button>
          <Link href="/auth/login">
            <Avatar className="h-9 w-9 border-2 border-zinc-800 hover:border-primary transition-colors cursor-pointer">
              <AvatarImage src="https://picsum.photos/seed/u1/100/100" />
              <AvatarFallback className="bg-zinc-800 text-white"><User /></AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </nav>
  );
}