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
    { label: "Total Videos", value: "45,210", icon: Video, color: "text-accent" },
    { label: "Reports", value: "24", icon: Flag, color: "text-destructive" },
    { label: "Storage Used", value: "2.4 TB", icon: BarChart3, color: "text-emerald-500" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-8 bg-background/30 space-y-8">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <h1 className="text-3xl font-bold tracking-tight">Admin Console</h1>
              </div>
              <p className="text-muted-foreground">Manage your community and moderate content.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" className="rounded-xl">Export Report</Button>
              <Button className="rounded-xl bg-primary">Site Settings</Button>
            </div>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <Card key={stat.label} className="shadow-sm border-none bg-card/60 backdrop-blur-sm">
                <CardContent className="p-6 flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                  <div className={`p-3 rounded-2xl bg-muted/50 ${stat.color}`}>
                    <stat.icon className="h-6 w-6" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <TabsList className="bg-muted/50 p-1 h-11 rounded-xl">
                <TabsTrigger value="videos" className="rounded-lg px-6 data-[state=active]:bg-card data-[state=active]:shadow-sm">Videos</TabsTrigger>
                <TabsTrigger value="users" className="rounded-lg px-6 data-[state=active]:bg-card data-[state=active]:shadow-sm">Users</TabsTrigger>
                <TabsTrigger value="categories" className="rounded-lg px-6 data-[state=active]:bg-card data-[state=active]:shadow-sm">Categories</TabsTrigger>
              </TabsList>
              
              <div className="flex items-center gap-2 max-w-sm w-full">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input placeholder="Search records..." className="pl-10 h-10 rounded-xl" />
                </div>
                <Button variant="outline" size="icon" className="h-10 w-10 rounded-xl">
                  <Filter className="h-4 w-4" />
                </Button>
              </div>
            </div>

            <TabsContent value="videos">
              <Card className="border-none shadow-sm overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow>
                      <TableHead>Video</TableHead>
                      <TableHead>Author</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3, 4, 5].map((i) => (
                      <TableRow key={i} className="hover:bg-muted/20">
                        <TableCell className="font-medium">
                          <div className="flex items-center gap-3">
                            <div className="w-16 aspect-video rounded-md overflow-hidden bg-muted relative shrink-0">
                              <AvatarImage src={`https://picsum.photos/seed/v${i}/100/100`} />
                            </div>
                            <span className="line-clamp-1 max-w-[200px]">The Future of Cloud Computing v{i}</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage src={`https://picsum.photos/seed/u${i}/100/100`} />
                            </Avatar>
                            <span className="text-sm">John Doe</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="rounded-md">Technology</Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={i % 3 === 0 ? "bg-amber-100 text-amber-700 hover:bg-amber-100" : "bg-emerald-100 text-emerald-700 hover:bg-emerald-100"}>
                            {i % 3 === 0 ? "Pending" : "Approved"}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-muted-foreground text-sm">Oct 24, 2024</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"><CheckCircle className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>
            </TabsContent>

            <TabsContent value="users">
              <Card className="border-none shadow-sm overflow-hidden">
                <Table>
                  <TableHeader className="bg-muted/30">
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Role</TableHead>
                      <TableHead>Videos</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[1, 2, 3].map((i) => (
                      <TableRow key={i} className="hover:bg-muted/20">
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                              <AvatarImage src={`https://picsum.photos/seed/p${i}/100/100`} />
                              <AvatarFallback>U</AvatarFallback>
                            </Avatar>
                            <div className="flex flex-col">
                              <span className="font-semibold text-sm">User_{i}99</span>
                              <span className="text-xs text-muted-foreground">Joined 2mo ago</span>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">user{i}@example.com</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="rounded-md">Creator</Badge>
                        </TableCell>
                        <TableCell className="text-sm font-medium">12</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">Active</Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-amber-600 hover:text-amber-700 hover:bg-amber-50"><Ban className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10"><Trash2 className="h-4 w-4" /></Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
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