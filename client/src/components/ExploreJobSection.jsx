import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { IndianRupee, MapPin } from "lucide-react"

const jobs = [ 
  {
    id: 1,
    title: "Video Content Creator",
    platform: "YouTube",
    creator: "Alex Vlogs",
    jobType: "Freelance",
    location: "Remote",
    earnings: "$1.5k - $3k / month",
    logo: "https://img.icons8.com/?size=100&id=19318&format=png&color=000000"
  },
  {
    id: 2,
    title: "Social Media Manager",
    platform: "Instagram",
    creator: "InstaLife Hub",
    jobType: "Full Time",
    location: "Remote",
    earnings: "$2k - $4k/ month",
    logo: "https://img.icons8.com/?size=100&id=32323&format=png&color=000000"
  },
  {
    id: 3,
    title: "Short-form Video Editor",
    platform: "TikTok",
    creator: "TrendTok Studio",
    jobType: "Contract",
    location: "Remote",
    earnings: "$800 - $1.5k / project",
    logo: "https://img.icons8.com/?size=100&id=118640&format=png&color=000000"
  },
  {
    id: 4,
    title: "Live Stream Host",
    platform: "Twitch",
    creator: "GameTime Live",
    jobType: "Part Time",
    location: "Hybrid - Los Angeles, CA",
    earnings: "$20 - $40 / hour",
    logo: "https://img.icons8.com/?size=100&id=18103&format=png&color=000000"
  },
  {
    id: 5,
    title: "Community Moderator",
    platform: "Reddit",
    creator: "ForumGuardians",
    jobType: "Part Time",
    location: "Remote",
    earnings: "$15 - $25 / hour",
    logo: "https://img.icons8.com/?size=100&id=13642&format=png&color=000000"
  },
  {
    id: 6,
    title: "Influencer Marketing Specialist",
    platform: "Snapchat",
    creator: "SnapTrend Agency",
    jobType: "Full Time",
    location: "Hybrid - New York, NY",
    earnings: "$3k - $5k / month",
    logo: "https://img.icons8.com/?size=100&id=36628&format=png&color=000000"
  },
]


export default function ExploreJobSection() {
  return (
    <section className="bg-[#fcffec] rounded-3xl py-16 max-w-7xl mx-auto">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-center text-3xl md:text-4xl lg:text-6xl font-extrabold mb-12">
          Explore <span className="text-[#9407ff]">5M+ Digital Media </span> that provides remote job
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobs?.map((job) => (
            <Card key={job.id} className=" shadow-none border rounded-2xl">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gray-100">
                  <img src={job.logo} alt={job.platform} className="h-8 w-8 object-contain" />
                </div>
                <div>
                  <CardTitle className="text-sm font-semibold">{job.creator}</CardTitle>
                  <CardDescription className="text-xs">{job.platform}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <h3 className="font-medium text-base mb-3">{job.title}</h3>
                <div className="flex gap-2 flex-wrap">
             
                    <Badge
                      
                      variant="secondary"
                      className={
                        job.jobType === "Full Time"
                          ? "bg-orange-100 text-orange-800"
                          : job.jobType === "Part Time"
                          ? "bg-blue-100 text-blue-800"
                          : "bg-sky-100 text-sky-800"
                      }
                    >
                      {job.jobType}
                    </Badge>
                
                </div>

                <div className="flex  justify-between items-center mt-3">
                    <p className="flex items-center gap-2 text-gray-700 text-sm"><MapPin size={16}/>{job.location}</p>

                    <p className="flex items-center gap-2 font-semibold text-sm"><IndianRupee size={16}/> {job.earnings}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        
        </div>
          <button className="bg-[#b0ade9] text-sm justify-self-center flex  rounded-md px-3 py-2 mt-6">See all</button>
      </div>
    </section>
  )
}
