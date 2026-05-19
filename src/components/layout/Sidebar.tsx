import Link from "next/link";
import { Home, Compass, PlaySquare, Clock, ThumbsUp, Flame, Library, History, Settings, HelpCircle, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";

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
  return (
    <aside className="w-64 hidden lg:block overflow-y-auto h-[calc(100vh-64px)] p-4 border-r bg-background/50">
      <div className="space-y-6">
        <div>
          <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Menu
          </h3>
          <div className="space-y-1">
            {navItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <Button variant="ghost" className="w-full justify-start gap-4 font-medium hover:bg-primary/10 hover:text-primary rounded-xl">
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h3 className="px-3 mb-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Library
          </h3>
          <div className="space-y-1">
            {libraryItems.map((item) => (
              <Link key={item.label} href={item.href}>
                <Button variant="ghost" className="w-full justify-start gap-4 font-medium rounded-xl">
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t">
          <Link href="/admin/dashboard">
            <Button variant="ghost" className="w-full justify-start gap-4 font-medium text-destructive hover:bg-destructive/10 hover:text-destructive rounded-xl">
              <ShieldAlert className="h-5 w-5" />
              Admin Panel
            </Button>
          </Link>
          <Button variant="ghost" className="w-full justify-start gap-4 font-medium rounded-xl mt-1">
            <Settings className="h-5 w-5" />
            Settings
          </Button>
          <Button variant="ghost" className="w-full justify-start gap-4 font-medium rounded-xl">
            <HelpCircle className="h-5 w-5" />
            Help
          </Button>
        </div>
      </div>
    </aside>
  );
}