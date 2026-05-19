"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { History } from "lucide-react";

export default function HistoryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-6 overflow-x-hidden text-center flex flex-col items-center justify-center pt-24">
          <History className="h-16 w-16 text-zinc-800 mb-4" />
          <h1 className="text-4xl font-black italic tracking-tighter uppercase mb-2">Watch History</h1>
          <p className="text-zinc-500 uppercase font-bold text-xs tracking-widest">History logging is currently disabled or empty.</p>
        </main>
      </div>
    </div>
  );
}
