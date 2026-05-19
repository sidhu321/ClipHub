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
    <div className="group cursor-pointer flex flex-col gap-3">
      <Link href={`/watch/${id}`} className="relative aspect-video overflow-hidden rounded-xl bg-muted shadow-md group-hover:shadow-xl transition-all duration-300 ring-1 ring-border/10">
        <Image 
          src={thumbnail} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] px-1.5 py-0.5 rounded font-medium">
          12:34
        </div>
      </Link>
      
      <div className="flex gap-3 px-1">
        <Link href={`/profile/${author}`} className="shrink-0">
          <div className="relative h-10 w-10 rounded-full overflow-hidden border border-border">
            <Image src={authorAvatar} alt={author} fill className="object-cover" />
          </div>
        </Link>
        <div className="flex-1 space-y-1 overflow-hidden">
          <Link href={`/watch/${id}`}>
            <h3 className="font-semibold text-sm line-clamp-2 leading-tight group-hover:text-primary transition-colors">
              {title}
            </h3>
          </Link>
          <div className="space-y-0.5">
            <p className="text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
              {author}
            </p>
            <p className="text-[11px] text-muted-foreground">
              {views} views • {createdAt}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full shrink-0">
          <MoreVertical className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}