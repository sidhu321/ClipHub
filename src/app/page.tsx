import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { VideoCard } from "@/components/video/VideoCard";
import { CATEGORIES, VIDEOS } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden bg-background/30">
          {/* Category Filter */}
          <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0">
            <ScrollArea className="w-full whitespace-nowrap">
              <div className="flex gap-3 pb-3">
                {CATEGORIES.map((cat, idx) => (
                  <Button 
                    key={cat} 
                    variant={idx === 0 ? "default" : "secondary"} 
                    className={`rounded-full px-5 text-xs font-medium ${idx === 0 ? 'shadow-lg shadow-primary/20' : ''}`}
                  >
                    {cat}
                  </Button>
                ))}
              </div>
              <ScrollBar orientation="horizontal" className="hidden" />
            </ScrollArea>
          </div>

          {/* Video Grid */}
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