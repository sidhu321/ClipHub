"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { VIDEOS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThumbsUp, ThumbsDown, Share2, Download, MoreHorizontal, User } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const video = VIDEOS.find(v => v.id === id) || VIDEOS[0];

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />
      <main className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content (Player & Info) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Player Wrapper */}
          <div className="aspect-video bg-zinc-950 rounded-sm overflow-hidden shadow-[0_0_50px_rgba(0,0,0,1)] relative border border-zinc-900 group">
            <video 
              src={video.videoUrl} 
              className="w-full h-full"
              controls
              autoPlay
            />
          </div>

          <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl font-black uppercase italic tracking-tighter leading-none">
              {video.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between gap-6 py-4 border-b border-zinc-900">
              <div className="flex items-center gap-4">
                <Link href={`/profile/${video.author}`}>
                  <div className="h-12 w-12 rounded-sm border border-zinc-800 overflow-hidden bg-zinc-900">
                    <img src={video.authorAvatar} alt={video.author} className="w-full h-full object-cover" />
                  </div>
                </Link>
                <div>
                  <Link href={`/profile/${video.author}`}>
                    <h3 className="font-black uppercase italic tracking-tighter text-lg hover:text-primary transition-colors">{video.author}</h3>
                  </Link>
                  <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">1.2M VERIFIED SUBSCRIBERS</p>
                </div>
                <Button variant="default" className="rounded-sm px-8 ml-4 h-11 bg-primary text-primary-foreground font-black uppercase italic tracking-tighter hover:bg-primary/90 transition-transform active:scale-95">
                  Subscribe
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center bg-zinc-900 rounded-sm border border-zinc-800">
                  <Button variant="ghost" size="sm" className="rounded-none gap-2 hover:bg-primary hover:text-primary-foreground h-11 font-black px-4">
                    <ThumbsUp className="h-4 w-4" />
                    <span className="text-sm">{video.likes / 1000}K</span>
                  </Button>
                  <div className="w-[1px] h-6 bg-zinc-800"></div>
                  <Button variant="ghost" size="sm" className="rounded-none hover:bg-destructive hover:text-white h-11 px-4">
                    <ThumbsDown className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="secondary" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 h-11 rounded-sm gap-2 font-black uppercase italic tracking-tighter px-6">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
                <Button variant="secondary" className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 h-11 w-11 p-0 flex items-center justify-center rounded-sm">
                  <MoreHorizontal className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="bg-zinc-950 border border-zinc-900 p-6 rounded-sm space-y-4">
              <div className="flex gap-4 text-xs font-black uppercase tracking-widest text-primary">
                <span>{video.views} VIEWS</span>
                <span className="text-zinc-600">•</span>
                <span>UPLOADED {video.createdAt}</span>
              </div>
              <p className="text-sm font-medium leading-relaxed text-zinc-400">
                {video.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <Badge variant="outline" className="rounded-sm border-zinc-800 bg-zinc-900 text-[10px] font-black uppercase italic tracking-tighter px-3 py-1">#PREMIUM</Badge>
                <Badge variant="outline" className="rounded-sm border-zinc-800 bg-zinc-900 text-[10px] font-black uppercase italic tracking-tighter px-3 py-1">#ULTRA_HD</Badge>
                <Badge variant="outline" className="rounded-sm border-zinc-800 bg-zinc-900 text-[10px] font-black uppercase italic tracking-tighter px-3 py-1">#EXCLUSIVE</Badge>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-8 pt-6">
              <h3 className="text-xl font-black uppercase italic tracking-tighter text-primary">42 Feedback Responses</h3>
              <div className="flex gap-4">
                <div className="h-11 w-11 rounded-sm border border-zinc-800 bg-zinc-900 overflow-hidden flex items-center justify-center shrink-0">
                  <User className="h-5 w-5 text-zinc-600" />
                </div>
                <div className="flex-1 space-y-4">
                  <Textarea 
                    placeholder="JOIN THE CONVERSATION..." 
                    className="min-h-[60px] bg-zinc-950 border-zinc-800 rounded-sm focus-visible:ring-primary font-black italic tracking-tighter placeholder:text-zinc-700" 
                  />
                  <div className="flex justify-end gap-3">
                    <Button variant="ghost" className="rounded-sm font-black uppercase italic tracking-tighter text-xs text-zinc-500">Cancel</Button>
                    <Button className="rounded-sm px-8 bg-primary text-primary-foreground font-black uppercase italic tracking-tighter hover:bg-primary/90">Submit</Button>
                  </div>
                </div>
              </div>

              {/* Mock Comments */}
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-4 rounded-sm hover:bg-zinc-900/30 transition-colors">
                  <div className="h-10 w-10 rounded-sm overflow-hidden border border-zinc-800 bg-zinc-900 shrink-0">
                    <img src={`https://picsum.photos/seed/c${i}/100/100`} className="w-full h-full object-cover" alt="user" />
                  </div>
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-black uppercase italic tracking-tighter">ANONYMOUS_USER_{i}23</span>
                      <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{i} HOURS AGO</span>
                    </div>
                    <p className="text-sm text-zinc-300 font-medium">This is exactly the type of content I come here for. The quality is unmatched!</p>
                    <div className="flex items-center gap-4 pt-1">
                      <button className="flex items-center gap-1.5 text-zinc-500 hover:text-primary transition-colors text-[10px] font-black uppercase">
                        <ThumbsUp className="h-3 w-3" /> 12
                      </button>
                      <button className="flex items-center gap-1.5 text-zinc-500 hover:text-destructive transition-colors text-[10px] font-black uppercase">
                        <ThumbsDown className="h-3 w-3" />
                      </button>
                      <button className="text-[10px] font-black uppercase italic text-zinc-600 hover:text-white transition-colors">Reply</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar (Up Next) */}
        <div className="lg:col-span-4 space-y-6">
          <h3 className="font-black text-xl uppercase italic tracking-tighter border-b border-primary/20 pb-2 text-primary">RECOMMENDED</h3>
          <div className="space-y-4">
            {VIDEOS.filter(v => v.id !== id).map((v) => (
              <Link key={v.id} href={`/watch/${v.id}`} className="flex gap-3 group cursor-pointer p-2 rounded-sm hover:bg-zinc-900/50 transition-all border border-transparent hover:border-zinc-800">
                <div className="relative w-40 aspect-video rounded-sm overflow-hidden shrink-0 bg-zinc-900 border border-zinc-800">
                  <Image src={v.thumbnail} alt={v.title} fill className="object-cover transition-transform group-hover:scale-110" />
                  <div className="absolute bottom-1 right-1 bg-black/80 text-primary text-[9px] px-1 font-black italic tracking-tighter border border-primary/20">12:34</div>
                </div>
                <div className="flex-1 space-y-1 overflow-hidden">
                  <h4 className="text-xs font-black uppercase italic tracking-tighter line-clamp-2 leading-tight group-hover:text-primary transition-colors">{v.title}</h4>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">{v.author}</p>
                  <p className="text-[9px] text-zinc-700 font-bold uppercase tracking-tighter">{v.views} VIEWS</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}