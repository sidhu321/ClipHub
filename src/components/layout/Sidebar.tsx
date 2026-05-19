"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, PlaySquare, Clock, ThumbsUp, Flame, Library, History, Settings, HelpCircle, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Compass, label: "Explore", href: "/explore" },
  { icon: Flame, label: "Trending", href: "/trending" },
  { icon: PlaySquare, label: "Subscriptions", href: "/subscriptions" },
];

const libraryItems = [
  { icon: Library, label: "Library", href: "/library" },
  { icon: History, label: "History", href: "/history" },
  { icon: Clock, label: "Watch Later", href: "/watch-later" },
  { icon: ThumbsUp, label: "Liked Videos", href: "/liked" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 hidden lg:block overflow-y-auto h-[calc(100vh-64px)] p-4 border-r border-zinc-900 bg-black">
      <div className="space-y-8">
        <div>
          <h3 className="px-3 mb-4 text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] italic">
            Main Interface
          </h3>
          <div className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.label} href={item.href}>
                  <Button 
                    variant="ghost" 
                    className={cn(
                      "w-full justify-start gap-4 font-black uppercase italic tracking-tighter h-11 rounded-sm transition-all",
                      isActive 
                        ? "bg-zinc-900 text-primary border-l-4 border-primary pl-3" 
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    )}
                  >
                    <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <h3 className="px-3 mb-4 text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] italic">
            Your Archive
          </h3>
          <div className="space-y-1">
            {libraryItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.label} href={item.href}>
                  <Button 
                    variant="ghost" 
                    className={cn(
                      "w-full justify-start gap-4 font-black uppercase italic tracking-tighter h-11 rounded-sm transition-all",
                      isActive 
                        ? "bg-zinc-900 text-primary border-l-4 border-primary pl-3" 
                        : "text-zinc-400 hover:bg-zinc-900 hover:text-white"
                    )}
                  >
                    <item.icon className={cn("h-5 w-5", isActive && "text-primary")} />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="pt-6 border-t border-zinc-900">
          <Link href="/admin/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-4 font-black uppercase italic tracking-tighter h-11 rounded-sm text-destructive hover:bg-destructive/10 hover:text-destructive">
              <ShieldAlert className="h-5 w-5" />
              Admin Access
            </Button>
          </Link>
          <Button variant="ghost" className="w-full justify-start gap-4 font-black uppercase italic tracking-tighter h-11 rounded-sm mt-1 text-zinc-400 hover:bg-zinc-900 hover:text-white">
            <Settings className="h-5 w-5" />
            Settings
          </Button>
        </div>
      </div>
    </aside>
  );
}