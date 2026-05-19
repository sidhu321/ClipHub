import Link from "next/link";
import Image from "next/image";
import { MoreVertical, Play } from "lucide-react";
import { Button } from "@/components/ui/button";

interface VideoCardProps {
  id: string;
  title: string;
  thumbnail: string;
  author: string;
  authorAvatar: string;
  views: string;
  createdAt: string;
}

export function VideoCard({ id, title, thumbnail, author, authorAvatar, views, createdAt }: VideoCardProps) {
  return (
    <div className="group cursor-pointer flex flex-col gap-2 bg-zinc-950 rounded-sm overflow-hidden pb-4 transition-all hover:bg-zinc-900 border border-transparent hover:border-zinc-800">
      <Link href={`/watch/${id}`} className="relative aspect-video overflow-hidden bg-zinc-900">
        <Image 
          src={thumbnail} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          data-ai-hint="video thumbnail"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <div className="bg-primary p-3 rounded-full text-primary-foreground shadow-2xl">
             <Play className="h-6 w-6 fill-current" />
           </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/90 text-primary text-[10px] px-1.5 py-0.5 rounded-sm font-black italic tracking-widest border border-primary/20">
          12:34
        </div>
      </Link>
      
      <div className="flex gap-3 px-3 mt-1">
        <Link href={`/profile/${author}`} className="shrink-0 mt-1">
          <div className="relative h-9 w-9 rounded-sm overflow-hidden border border-zinc-800 bg-zinc-900">
            <Image src={authorAvatar} alt={author} fill className="object-cover" />
          </div>
        </Link>
        <div className="flex-1 space-y-0.5 overflow-hidden">
          <Link href={`/watch/${id}`}>
            <h3 className="font-black text-sm line-clamp-2 leading-tight text-white group-hover:text-primary transition-colors uppercase italic tracking-tighter">
              {title}
            </h3>
          </Link>
          <div className="space-y-0.5">
            <p className="text-[10px] text-zinc-500 hover:text-primary transition-colors cursor-pointer font-black uppercase tracking-widest">
              {author}
            </p>
            <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-tighter">
              {views} VIEWS • {createdAt}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-sm shrink-0 text-zinc-700 hover:text-primary">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}