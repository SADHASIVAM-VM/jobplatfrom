// app/components/how-it-works.tsx
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Eye, EyeOff, Bookmark } from "lucide-react"
import { useState } from "react"

export default function HowItWorks() {
  const [showPwd, setShowPwd] = useState(false)

  return (
    <section className="w-full">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Easy to Use , Easy to Apply
        </h2>
        <p className="mt-3 text-muted-foreground">How it Works</p>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {/* 1. Sign Up */}
          <Card className="bg-violet-50/70 border-none">
            <CardHeader className="text-left">
              <CardTitle className="text-2xl leading-tight">
                Sign Up For<br />JobUp
              </CardTitle>
              <CardDescription className="pt-2">lets Get Started</CardDescription>
            </CardHeader>
            <CardContent>
              {/* mini login mock */}
              <div className="mx-auto w-full rounded-xl bg-white p-4 shadow-sm">
                 
            <div className="flex py-5 items-center gap-2 border-b pb-3 mb-3">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-400"></div>
            
            </div>

                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  Email
                </label>
                <Input
                  placeholder="johnsmith@gmail.com"
                  className="mb-3"
                  type="email"
                />

                <label className="block text-sm font-medium text-muted-foreground mb-1">
                  Password
                </label>
                <div className="relative">
                  <Input
                    type={showPwd ? "text" : "password"}
                    defaultValue="password123"
                    className="pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPwd(v => !v)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    aria-label="Toggle password visibility"
                  >
                    {showPwd ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>

                <Button className="mt-4 w-full text-black bg-[#b0ade9] hover:bg-violet-500">
                  Login
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* 2. Find a job */}
          <Card className="bg-rose-50/70 border-none">
            <CardHeader className="text-left">
              <CardTitle className="text-2xl leading-tight">
                Find a job to<br />liking
              </CardTitle>
              <CardDescription className="pt-2">lets Get Started</CardDescription>
            </CardHeader>
            <CardContent>
              {/* search bar */}
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search for jobs"
                  className="pl-9 pr-28 rounded-full bg-white py-5"
                />
                <Button
                  className="absolute text-xs text-black right-1 top-1/2 -translate-y-1/2 rounded-full bg-[#b0ade9] hover:bg-violet-500"
                  size="sm"
                >
                  Search
                </Button>
              </div>

              {/* job tiles */}
              <div className="space-y-3">
                <div className="flex items-center justify-between rounded-xl border bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-md bg-blue-500 text-white font-bold">T</div>
                    <div>
                      <div className="text-sm font-medium">Video Editor</div>
                      <div className="text-xs  text-start text-muted-foreground">tiktok ↗</div>
                    </div>
                  </div>
                  <Bookmark className="h-4 w-4 text-muted-foreground" />
                </div>

                <div className="flex items-center justify-between rounded-xl border bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-md bg-black text-white font-bold">F</div>
                    <div>
                      <div className="text-sm font-medium">Content Writer</div>
                      <div className="text-xs  text-start text-muted-foreground">Instagram ↗</div>
                    </div>
                  </div>
                  <Bookmark className="h-4 w-4 text-muted-foreground" />
                </div>


                <div className="flex items-center justify-between rounded-xl border bg-white px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-md bg-red-500 text-white font-bold">YT</div>
                    <div>
                      <div className="text-sm font-medium">Thumbnail Designer</div>
                      <div className="text-xs text-start text-muted-foreground">Adobe ↗</div>
                    </div>
                  </div>
                  <Bookmark className="h-4 w-4 text-muted-foreground" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* 3. Apply */}
          <Card className="bg-pink-50/70 border-none">
          
            <CardHeader className="text-left">
              <CardTitle className="text-2xl leading-tight">
                Apply to job<br />your Choice
              </CardTitle>
              <CardDescription className="pt-2">lets Get Started</CardDescription>
            </CardHeader>
            <CardContent>
              {/* simple form mock */}
              <div className="rounded-xl bg-white p-4 shadow-sm">
                  <div className="flex py-5 items-center gap-2 border-b pb-3 mb-3">
              <div className="h-3 w-3 rounded-full bg-red-400"></div>
              <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
              <div className="h-3 w-3 rounded-full bg-green-400"></div>
            
            </div>
                <div className="mb-4">
                  <label className="block text-sm  text-start  font-medium text-muted-foreground mb-1">
                    Full name
                  </label>
                  <Input placeholder="Jane Doe" />
                </div>
                <div className="mb-4">
                  <label className="block text-sm  text-start font-medium text-muted-foreground mb-1">
                    Email address
                  </label>
                  <Input placeholder="jane@example.com" type="email" />
                </div>
                <Button className="w-full bg-[#b0ade9] text-black hover:bg-violet-500">
                  Apply Now
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
