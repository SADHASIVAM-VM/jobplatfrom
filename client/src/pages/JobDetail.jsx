import { Bookmark, MapPin, Clock, FileText } from "lucide-react";
import JobNavbarr from "../components/Navbar";
import JobGrid from "../components/JobGrid";
import Cards from "../components/Cards";
import { bookmarkedJobs } from "../data/jobs";

export default function JobDetail() {
  const job = {
    title: "Instagram Reels Editor",
    company: "Charli & Team",
    location: "Miami, FL",
    type: "Freelance",
    remote: true,
    experience: "1–3 Years",
    date: "Posted 2 days ago",
    description: `We're looking for a creative and detail-oriented Instagram Reels Editor to join Charli's content team. You will work closely with the creative director and social media managers to edit high-engagement Reels that resonate with Gen Z audiences.`,
    qualifications: [
      "1–3 years of video editing experience for social media (especially short-form)",
      "Expert in CapCut, Adobe Premiere Pro, or Final Cut",
      "Strong knowledge of Instagram trends and sounds",
      "Ability to turn around content quickly under tight deadlines"
    ],
    responsibilities: [
      "Edit daily Reels from raw footage",
      "Collaborate with the creative team on storytelling and pacing",
      "Select trending audio and transitions",
      "Maintain visual brand consistency"
    ],
    attachments: [
      { title: "Style Guide", url: "#", type: "pdf" },
      { title: "Reference Reel", url: "#", type: "video" }
    ]
  };



  const otherJobs = [
    {
      title: "TikTok Content Assistant",
      type: "Internship",
      location: "Remote",
      experience: "Entry Level",
      applicants: 40,
      time: "2 days ago"
    }
  ];

  return (
  
    <div className="p-3 md:p-6 min-h-screen ">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-8 bg-white p-6 rounded-xl ">
        {/* LEFT - Main Job Detail */}
        <div>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-semibold">{job.title}</h1>
              <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                <img
                  src="https://images.seeklogo.com/logo-png/43/1/mrbeast-logo-png_seeklogo-432663.png"
                  alt="Charli"
                  className="w-16 rounded"
                />
                <span>{job.company}</span>
                •
                <MapPin size={14} />
                <span>{job.location}</span>
              </div>
              <div className="flex gap-2 mt-2 text-xs text-gray-600">
                <span className="bg-gray-100 px-2 py-1 rounded-full">{job.type}</span>
                <span className="bg-gray-100 px-2 py-1 rounded-full">
                  {job.remote ? "Remote" : "Onsite"}
                </span>
                <span className="bg-gray-100 px-2 py-1 rounded-full">{job.experience}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-medium hover:bg-blue-700">
                Apply Now
              </button>
              <button className="p-2 rounded border text-gray-600 hover:bg-gray-100">
                <Bookmark size={18} />
              </button>
            </div>
          </div>

          {/* Description */}
          <section className="mt-6">
            <h3 className="text-lg font-semibold mb-2">About this role</h3>
            <p className="text-sm text-gray-700 leading-relaxed">{job.description}</p>
          </section>

          {/* Qualifications */}
          <section className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Qualifications</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {job.qualifications.map((q, idx) => (
                <li key={idx}>{q}</li>
              ))}
            </ul>
          </section>

          {/* Responsibilities */}
          <section className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Responsibilities</h3>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
              {job.responsibilities.map((r, idx) => (
                <li key={idx}>{r}</li>
              ))}
            </ul>
          </section>

          {/* Attachments */}
          {job.attachments?.length > 0 && (
            <section className="mt-6">
              <h3 className="text-lg font-semibold mb-2">Attachment</h3>
              <div className="flex gap-4">
                {job.attachments.map((file, idx) => (
                  <a
                    key={idx}
                    href={file.url}
                    className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
                  >
                    <FileText size={16} />
                    {file.title}
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* RIGHT - Sidebar */}
        <div className="space-y-6  p-3 rounded-2xl">
          <div>
            <h4 className="font-semibold mb-3">Similar Jobs</h4>
            <div className="space-y-3 lg:max-h-screen overflow-scroll">
            {bookmarkedJobs.map((job, idx) => (
              <Cards {...job}/>
            ))}
             
            </div>
          </div>

          {/* <div>
            <h4 className="font-semibold mb-3">Other Jobs From Charli & Team</h4>
            <div className="space-y-3">
              {otherJobs.map((job, idx) => (
                <div
                  key={idx}
                  className="p-3 border rounded-lg bg-white hover:shadow-sm transition"
                >
                  <h5 className="font-medium text-sm">{job.title}</h5>
                  <div className="flex flex-wrap gap-1 text-xs mt-2 text-gray-600">
                    <span className="bg-gray-100 px-2 py-0.5 rounded">{job.type}</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded">{job.experience}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1">{job.time} • {job.applicants} Applicants</p>
                </div>
              ))}
            </div>
          </div>
           */}
        </div>
      </div>
    </div>)
}
