"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { 
  Users, 
  Video, 
  Trash2, 
  Ban, 
  CheckCircle, 
  BarChart3, 
  Filter, 
  Search,
  MoreVertical,
  Flag,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("videos");

  const stats = [
    { label: "Total Users", value: "12,842", icon: Users, color: "text-primary" },
    { label: "Total Videos", value: "45,210", icon: Video, color: "text-primary" },
    { label: "Reports", value: "24", icon: Flag, color: "text-destructive" },
    { label: "Storage Used", value: "2.4 TB", icon: BarChart3, color: "text-white" },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-8 space-y-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <h1 className="text-3xl font-black uppercase tracking-tighter">Admin Console</h1>
              </div>
              <p className="text-zinc-500 font-medium">Manage your community and moderate content.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-md border-zinc-800 hover:bg-zinc-900 text-white font-bold uppercase text-xs">Export Report</Button>
              <Button className="rounded-md bg-primary hover:bg-primary/90 text-white font-bold uppercase text-xs">Site Settings</Button>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="border-zinc-800 bg-zinc-950/50 backdrop-blur-sm shadow-xl">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-500">{stat.label}</p>
                    <p className="text-3xl font-black">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-zinc-900 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <TabsList className="bg-zinc-900 border border-zinc-800 p-1 h-11 rounded-md">
                <TabsTrigger value="videos" className="rounded-sm px-6 font-bold uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-white">Videos</TabsTrigger>
                <TabsTrigger value="users" className="rounded-sm px-6 font-bold uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-white">Users</TabsTrigger>
                <TabsTrigger value="categories" className="rounded-sm px-6 font-bold uppercase text-xs data-[state=active]:bg-primary data-[state=active]:text-white">Categories</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-2 max-w-sm w-full">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-500" />
                  <Input placeholder="Search records..." className="pl-10 h-10 rounded-md bg-zinc-900 border-zinc-800 text-white focus-visible:ring-primary" />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-md border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-white">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="videos">
              <Card className="border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-zinc-900/50">
                    <TableRow className="hover:bg-transparent border-zinc-800">
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Video</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Author</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Category</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Date</TableHead>
                      <TableHead className="text-right text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i} className="hover:bg-zinc-900/30 border-zinc-800">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-3">
                            <div className="w-20 aspect-video rounded-sm overflow-hidden bg-zinc-900 relative shrink-0 border border-zinc-800">
                              <img 
                                src={`https://picsum.photos/seed/v${i}/200/112`} 
                                alt="Video thumbnail"
                                className="object-cover w-full h-full"
                              />
                            </div>
                            <span className="line-clamp-1 max-w-[200px] font-bold text-sm">The Future of Content v{i}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-7 w-7 border border-zinc-800">
                              <AvatarImage src={`https://picsum.photos/seed/u${i}/100/100`} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <span className="text-xs font-semibold text-zinc-300">Creator_{i}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="rounded-sm border-zinc-700 text-zinc-400 font-bold text-[10px] uppercase">Tech</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={i % 3 === 0 ? "bg-zinc-800 text-primary hover:bg-zinc-800 border border-primary/20" : "bg-primary text-white hover:bg-primary"}>
                            {i % 3 === 0 ? "Review" : "Live"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-zinc-500 text-xs font-medium">2h ago</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10"><CheckCircle className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500"><MoreVertical className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card className="border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden">
                <Table>
                  <TableHeader className="bg-zinc-900/50">
                    <TableRow className="hover:bg-transparent border-zinc-800">
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">User</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Email</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Role</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Videos</TableHead>
                      <TableHead className="text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Status</TableHead>
                      <TableHead className="text-right text-zinc-500 font-bold uppercase text-[10px] tracking-widest">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3].map((i) => (
                      <TableRow key={i} className="hover:bg-zinc-900/30 border-zinc-800">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9 border-2 border-zinc-800">
                              <AvatarImage src={`https://picsum.photos/seed/p${i}/100/100`} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-bold text-sm">User_{i}99</span>
                              <span className="text-[10px] text-zinc-500 font-bold uppercase">Member</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-xs text-zinc-400 font-medium">user{i}@example.com</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 font-bold text-[10px] uppercase">Creator</Badge>
                        </TableCell>
                        <TableCell className="text-sm font-black text-primary">12</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-zinc-900 text-primary border border-primary/20">Active</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-primary hover:bg-primary/10"><Ban className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-zinc-500"><MoreVertical className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>
          </Tabs>
        </main>
      </div>
    </div>
  );
}
