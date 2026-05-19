"use client";

import { use } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { VideoCard } from "@/components/video/VideoCard";
import { VIDEOS } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

export default function ProfilePage({ params }: { params: Promise<{ username: string }> }) {
  const { username } = use(params);
  const decodedUsername = decodeURIComponent(username);
  
  // Find videos by this author
  const authorVideos = VIDEOS.filter(v => v.author === decodedUsername);
  const authorAvatar = authorVideos.length > 0 ? authorVideos[0].authorAvatar : `https://picsum.photos/seed/${decodedUsername}/200/200`;

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-x-hidden">
          {/* Header/Banner Area */}
          <div className="h-48 w-full bg-zinc-900 border-b border-zinc-800 relative">
            <div className="absolute -bottom-12 left-8 flex items-end gap-6">
              <div className="h-32 w-32 rounded-sm border-4 border-black bg-zinc-800 overflow-hidden">
                <img src={authorAvatar} alt={decodedUsername} className="w-full h-full object-cover" />
              </div>
              <div className="pb-2 space-y-1">
                <h1 className="text-4xl font-black italic uppercase tracking-tighter">{decodedUsername}</h1>
                <p className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Professional Creator • 1.2M Subscribers</p>
              </div>
            </div>
          </div>

          <div className="mt-20 px-8 pb-12">
            <div className="flex items-center gap-4 mb-12 border-b border-zinc-900 pb-4">
              <Button className="rounded-sm bg-primary text-primary-foreground font-black uppercase italic tracking-tighter h-12 px-8">Subscribe</Button>
              <Button variant="outline" className="rounded-sm border-zinc-800 bg-zinc-950 font-black uppercase h-12 px-8">Join Channel</Button>
            </div>

            <div className="space-y-8">
              <h2 className="text-2xl font-black uppercase italic tracking-tighter text-primary">Uploads</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-x-4 gap-y-8">
                {authorVideos.length > 0 ? (
                  authorVideos.map((video) => (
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
                  ))
                ) : (
                  <p className="text-zinc-500 italic">This creator hasn't uploaded any videos yet.</p>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
