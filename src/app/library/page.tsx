"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Library } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LibraryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden">
          <header className="mb-8 flex items-center gap-3">
            <Library className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-black italic tracking-tighter uppercase">Your Library</h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-zinc-900 border-zinc-800">
              <CardContent className="p-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-zinc-800 flex items-center justify-center">
                   <Library className="h-8 w-8 text-zinc-500" />
                </div>
                <h3 className="text-xl font-black uppercase italic">No saved content</h3>
                <p className="text-zinc-500 max-w-xs">Start saving videos to see them here in your personal library collection.</p>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  );
}
