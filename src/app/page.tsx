"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { VideoCard } from "@/components/video/VideoCard";
import { CATEGORIES, VIDEOS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { useState } from "react";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos = activeCategory === "All" 
    ? VIDEOS 
    : VIDEOS.filter(v => v.category === activeCategory);

  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          {/* Category Filter */}
          <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex gap-3 pb-3">
                {CATEGORIES.map((cat) => (
                  <Button 
                    key={cat} 
                    onClick={() => setActiveCategory(cat)}
                    variant={activeCategory === cat ? "default" : "secondary"} 
                    className={`rounded-sm px-6 font-black uppercase italic tracking-tighter text-xs h-9 transition-all active:scale-95 ${
                      activeCategory === cat 
                        ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(255,165,0,0.3)]' 
                        : 'bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800'
                    }`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" className="hidden" />
            </ScrollArea>
          </div>

          {/* Video Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-10">
            {filteredVideos.map((video) => (
              <VideoCard 
                key={video.id}
                id={video.id}
                title={video.title}
                thumbnail={video.thumbnail}
                author={video.author}
                authorAvatar={video.authorAvatar}
                views={video.views}
                createdAt={video.createdAt}
              />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}