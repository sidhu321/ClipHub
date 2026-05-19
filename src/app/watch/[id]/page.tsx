"use client";

import { use } from "react";
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { VIDEOS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const video = VIDEOS.find(v => v.id === id) || VIDEOS[0];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="container mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content (Player & Info) */}
        <div className="lg:col-span-8 space-y-4">
          {/* Player Wrapper */}
          <div className="aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative group">
            <video 
              src={video.videoUrl} 
              className="w-full h-full"
              controls
              autoPlay
            />
          </div>

          <div className="space-y-4">
            <h1 className="text-xl sm:text-2xl font-bold line-clamp-2 leading-tight">
              {video.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-4 py-2 border-b">
              <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={video.authorAvatar} />
                  <AvatarFallback>{video.author[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-semibold">{video.author}</h3>
                  <p className="text-xs text-muted-foreground">1.2M subscribers</p>
                </div>
                <Button variant="default" className="rounded-full px-6 ml-2 h-9 bg-primary hover:bg-primary/90">
                  Subscribe
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-secondary rounded-full">
                  <Button variant="ghost" size="sm" className="rounded-l-full gap-2 hover:bg-primary/10 hover:text-primary h-9">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm font-medium">{video.likes / 1000}K</span>
                  </Button>
                  <div className="w-[1px] h-4 bg-border"></div>
                  <Button variant="ghost" size="sm" className="rounded-r-full hover:bg-primary/10 hover:text-primary h-9">
                    <ThumbsDown className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="secondary" size="sm" className="rounded-full gap-2 h-9">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button variant="secondary" size="sm" className="rounded-full h-9 hidden sm:flex">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="secondary" size="icon" className="rounded-full h-9">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <div className="bg-secondary/40 p-4 rounded-xl space-y-2">
              <div className="flex gap-2 text-sm font-semibold">
                <span>{video.views} views</span>
                <span>{video.createdAt}</span>
              </div>
              <p className="text-sm whitespace-pre-wrap leading-relaxed text-muted-foreground">
                {video.description}
              </p>
              <div className="flex gap-2 pt-2">
                <Badge variant="outline" className="rounded-md">#nextjs</Badge>
                <Badge variant="outline" className="rounded-md">#webdev</Badge>
                <Badge variant="outline" className="rounded-md">#programming</Badge>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-6 pt-4">
              <h3 className="text-lg font-bold">42 Comments</h3>
              <div className="flex gap-4">
                <Avatar className="h-10 w-10 shrink-0">
                  <AvatarImage src="https://picsum.photos/seed/u1/100/100" />
                </Avatar>
                <div className="flex-1 space-y-2">
                  <Textarea placeholder="Add a comment..." className="min-h-[40px] border-x-0 border-t-0 border-b rounded-none focus-visible:ring-0 focus-visible:border-primary transition-all px-0" />
                  <div className="flex justify-end gap-2">
                    <Button variant="ghost" size="sm" className="rounded-full">Cancel</Button>
                    <Button size="sm" className="rounded-full px-6">Comment</Button>
                  </div>
                </div>
              </div>

              {/* Mock Comments */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4">
                  <Avatar className="h-10 w-10 shrink-0">
                    <AvatarImage src={`https://picsum.photos/seed/c${i}/100/100`} />
                  </Avatar>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">User_{i}23</span>
                      <span className="text-xs text-muted-foreground">{i} hours ago</span>
                    </div>
                    <p className="text-sm">This video is amazing! Thanks for sharing this detailed explanation. Really helped me with my project.</p>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><ThumbsUp className="h-3 w-3" /></Button>
                      <span className="text-xs text-muted-foreground">12</span>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full"><ThumbsDown className="h-3 w-3" /></Button>
                      <Button variant="ghost" size="sm" className="h-8 rounded-full text-xs ml-2">Reply</Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (Up Next) */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="font-bold text-lg mb-4">Up next</h3>
          <div className="space-y-4">
            {VIDEOS.filter(v => v.id !== id).map((v) => (
              <div key={v.id} className="flex gap-3 group cursor-pointer">
                <div className="relative w-40 aspect-video rounded-lg overflow-hidden shrink-0 bg-muted">
                  <Image src={v.thumbnail} alt={v.title} fill className="object-cover" />
                </div>
                <div className="flex-1 space-y-1 overflow-hidden">
                  <h4 className="text-sm font-semibold line-clamp-2 leading-tight group-hover:text-primary transition-colors">{v.title}</h4>
                  <p className="text-xs text-muted-foreground">{v.author}</p>
                  <p className="text-xs text-muted-foreground">{v.views} views • {v.createdAt}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}