import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4">
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center">
          <span className="text-2xl font-black tracking-tighter text-white">
            CLIP
          </span>
          <span className="ml-1 bg-primary text-primary-foreground px-2 py-0.5 rounded-md text-2xl font-black tracking-tighter">
            HUB
          </span>
        </Link>
      </div>

      <Card className="w-full max-w-md border-zinc-800 shadow-2xl bg-zinc-950">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-black uppercase text-white">Login</CardTitle>
          <CardDescription className="text-zinc-500">Access your personalized content hub</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-zinc-400">Email</Label>
            <Input id="email" type="email" placeholder="name@example.com" className="h-11 rounded-md bg-zinc-900 border-zinc-800 text-white" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password" className="text-zinc-400">Password</Label>
              <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
            </div>
            <Input id="password" type="password" className="h-11 rounded-md bg-zinc-900 border-zinc-800 text-white" />
          </div>
          <Button className="w-full h-11 rounded-md bg-primary hover:bg-primary/90 text-primary-foreground font-black uppercase transition-all">
            Sign In
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </CardContent>
        <CardFooter className="flex flex-col space-y-4">
          <p className="text-center text-sm text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-primary font-bold hover:underline">Sign up</Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}