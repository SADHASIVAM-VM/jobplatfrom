// import { Bookmark, Clock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bookmark, IndianRupee, MapPin } from "lucide-react"
import ic11 from '../assets/socialIcon/Icons8/ic11.png'
import ic3 from '../assets/socialIcon/Icons8/ic3.png'
export default function Cards(job = e) {
  // return (
  //   <div className="border p-5 rounded-lg bg-white hover:shadow-md transition-all relative">
  //     <div className="flex items-center gap-4">
  //       <img src={e.logo} alt={e.company} className="w-10 h-10 rounded" />
  //       <div>
  //         <h3 className="font-semibold text-lg">{e.title}</h3>
  //         <p className="text-sm text-gray-500">
  //           {e.company} • {e.location}
  //         </p>
  //       </div>
  //     </div>
  //     <div className="mt-3 flex flex-wrap gap-2 text-sm text-gray-600">
  //       <p>{e.remote ? "Remote" : "Onsite"}</p>
  //       <p>{e.experience}</p>
  //     </div>
  //     <span className="text-orange-600 text-xs py-3 flex gap-2 items-center">
  //       <Clock size={"12px"} /> Be an early applicant
  //     </span>
  //     <div className="flex justify-between items-center">
  //       <p className="text-xs text-gray-400 mt-2 ">{e.timePosted}</p>
  //       <p className="font-medium"> {e.salary}</p>
  //     </div>

  //     <span className="absolute top-2 right-2">
  //       <Bookmark size={"16px"} />
  //     </span>
  //   </div>
  // );

  return(
            <Card key={job.id} className="relative bg-blue-50/50 shadow-none border rounded-2xl">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <div className="h-12 w-12 rounded-lg flex items-center justify-center bg-gray-100">
                  <img src={job.id%2==0 ?ic3: ic11} alt={job.platform} className="h-8 w-8 object-contain" />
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

                    <p className="flex items-center gap-2 font-bold text-sm"><IndianRupee size={16}/> {job.earnings}</p>
                </div>
              </CardContent>
              <span className="absolute top-2 right-2">
       <Bookmark size={"16px"} />
      </span>
            </Card>
          
  )

}
