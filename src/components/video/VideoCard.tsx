import Link from "next/link";
import Image from "next/image";
import { MoreVertical } from "lucide-react";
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
    <div className="group cursor-pointer flex flex-col gap-2 bg-zinc-950 rounded-lg overflow-hidden pb-3">
      <Link href={`/watch/${id}`} className="relative aspect-video overflow-hidden bg-zinc-900 transition-all duration-300">
        <Image 
          src={thumbnail} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/90 text-white text-[11px] px-1.5 py-0.5 rounded font-bold">
          12:34
        </div>
      </Link>
      
      <div className="flex gap-3 px-3 mt-1">
        <Link href={`/profile/${author}`} className="shrink-0">
          <div className="relative h-9 w-9 rounded-full overflow-hidden border border-zinc-800">
            <Image src={authorAvatar} alt={author} fill className="object-cover" />
          </div>
        </Link>
        <div className="flex-1 space-y-0.5 overflow-hidden">
          <Link href={`/watch/${id}`}>
            <h3 className="font-bold text-sm line-clamp-2 leading-tight text-white group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
          <div className="space-y-0.5">
            <p className="text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer font-medium">
              {author}
            </p>
            <p className="text-[11px] text-zinc-500">
              {views} views • {createdAt}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full shrink-0 text-zinc-500 hover:text-white">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}