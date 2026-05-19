"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Upload as UploadIcon, X, Sparkles, Loader2, Play, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/mock-data";
import { suggestVideoCategories } from "@/ai/flows/ai-video-category-suggestion";
import { useToast } from "@/hooks/use-toast";

export default function UploadPage() {
  const { toast } = useToast();
  const [isUploading, setIsUploading] = useState(false);
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [file, setFile] = useState<File | null>(null);

  const handleAiSuggest = async () => {
    if (!title || !description) {
      toast({
        title: "Missing Information",
        description: "Please enter a title and description for AI suggestions.",
        variant: "destructive"
      });
      return;
    }

    setIsSuggesting(true);
    try {
      const result = await suggestVideoCategories({
        title,
        description,
        availableCategories: CATEGORIES.filter(c => c !== "All")
      });
      setSelectedCategories(result.suggestedCategories);
      toast({
        title: "AI Analysis Complete",
        description: `Suggested: ${result.suggestedCategories.join(", ")}`,
      });
    } catch (error) {
      toast({
        title: "AI Suggestion Failed",
        description: "Could not analyze content. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsSuggesting(false);
    }
  };

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      toast({
        title: "Upload Successful",
        description: "Your video has been sent for processing.",
      });
      // Reset form or redirect
    }, 2000);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 p-4 sm:p-8 bg-background/30">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">Upload Video</h1>
              <p className="text-muted-foreground">Share your creative content with the ClipConnect community.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-6">
                <Card className="border-2 border-dashed bg-card/50">
                  <CardContent className="pt-10 pb-10 flex flex-col items-center justify-center space-y-4">
                    {!file ? (
                      <>
                        <div className="bg-primary/10 p-4 rounded-full">
                          <UploadIcon className="h-10 w-10 text-primary" />
                        </div>
                        <div className="text-center space-y-1">
                          <p className="font-semibold text-lg">Select video file to upload</p>
                          <p className="text-sm text-muted-foreground">Your videos will be private until you publish them.</p>
                        </div>
                        <Button variant="default" className="rounded-full px-8 bg-primary">
                          Select File
                        </Button>
                      </>
                    ) : (
                      <div className="w-full space-y-4">
                        <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl border border-primary/20">
                          <div className="flex items-center gap-3">
                            <div className="bg-primary/20 p-2 rounded-lg text-primary">
                              <Play className="h-5 w-5 fill-current" />
                            </div>
                            <div>
                              <p className="font-medium">{file.name}</p>
                              <p className="text-xs text-muted-foreground">42.5 MB</p>
                            </div>
                          </div>
                          <Button variant="ghost" size="icon" onClick={() => setFile(null)} className="rounded-full hover:bg-destructive/10 hover:text-destructive">
                            <X className="h-5 w-5" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card className="shadow-sm">
                  <CardHeader>
                    <CardTitle>Video Details</CardTitle>
                    <CardDescription>Provide metadata to help others discover your video.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="title">Title (required)</Label>
                      <Input 
                        id="title" 
                        placeholder="Add a title that describes your video" 
                        className="rounded-xl h-12"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea 
                        id="description" 
                        placeholder="Tell viewers about your video" 
                        className="min-h-[150px] rounded-xl resize-none"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <Label>Categories</Label>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="h-8 rounded-full gap-2 border-primary/20 text-primary hover:bg-primary/10 transition-all"
                          onClick={handleAiSuggest}
                          disabled={isSuggesting}
                        >
                          {isSuggesting ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                          AI Suggest
                        </Button>
                      </div>
                      <div className="flex flex-wrap gap-2 p-3 bg-muted/30 rounded-xl min-h-[50px]">
                        {CATEGORIES.filter(c => c !== "All").map((cat) => (
                          <Badge 
                            key={cat} 
                            variant={selectedCategories.includes(cat) ? "default" : "secondary"}
                            className="cursor-pointer px-3 py-1 rounded-full transition-all"
                            onClick={() => {
                              setSelectedCategories(prev => 
                                prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
                              );
                            }}
                          >
                            {cat}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Card className="shadow-sm overflow-hidden">
                  <CardHeader className="bg-muted/30">
                    <CardTitle className="text-base">Visibility</CardTitle>
                  </CardHeader>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">Public</p>
                        <p className="text-xs text-muted-foreground">Everyone can see this video.</p>
                      </div>
                      <div className="h-4 w-4 rounded-full border-2 border-primary flex items-center justify-center">
                        <div className="h-2 w-2 rounded-full bg-primary" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between opacity-50">
                      <div className="space-y-0.5">
                        <p className="text-sm font-medium">Private</p>
                        <p className="text-xs text-muted-foreground">Only you and people you choose.</p>
                      </div>
                      <div className="h-4 w-4 rounded-full border-2 border-muted" />
                    </div>
                  </CardContent>
                </Card>

                <div className="p-1">
                  <Button 
                    className="w-full h-12 rounded-xl text-lg font-semibold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
                    onClick={handleUpload}
                    disabled={isUploading}
                  >
                    {isUploading ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Uploading...
                      </>
                    ) : "Upload Video"}
                  </Button>
                </div>

                <Card className="bg-accent/10 border-accent/20">
                  <CardContent className="p-4">
                    <div className="flex gap-3">
                      <CheckCircle2 className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold">Community Guidelines</p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          By submitting your videos, you acknowledge that you agree to ClipConnect's Terms of Service and Community Guidelines.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}