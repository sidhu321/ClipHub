"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { VideoCard } from "@/components/video/VideoCard";
import { VIDEOS } from "@/lib/mock-data";
import { Compass } from "lucide-react";

export default function ExplorePage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          <header className="mb-8 flex items-center gap-3">
            <Compass className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-black italic tracking-tighter uppercase">Explore Content</h1>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-8">
            {VIDEOS.map((video) => (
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
