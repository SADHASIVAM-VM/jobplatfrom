import {
  Search,
  BadgeDollarSign,
  CalendarClock,
  Video,
  Code,
  Laptop
} from "lucide-react";

export default function SidebarFilters() {
  return (
    <aside className="w-full  sticky top-8 p-4 bg-gray-50 rounded-xl border space-y-6">
      {/* 🔍 Search Box */}
      <div>
        <label className="block text-sm font-medium text-black mb-1">Search Jobs</label>
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title, creator..."
            className="w-full px-4 py-2 rounded-lg border text-sm focus:outline-none focus:ring-1 focus:ring-gray-600"
          />
          <Search className="absolute right-3 top-2.5 h-4 w-4 text-black" />
        </div>
      </div>

      {/* 🧑‍💻 Job Type */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Job Type</h4>
        <div className="flex flex-wrap gap-2">
          {["Full-time", "Part-time", "Freelance", "Internship"].map((type, index) => (
            <button
              key={type}
              className={`px-3 py-1 text-xs  hover:bg-blue-100 text-gray-800 bg-violet-100 rounded-full ${index == 2 && "bg-violet-400 text-white/90"}`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* 📱 Platform */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Platform</h4>
        <div className="flex flex-wrap gap-2">
          {["YouTube", "Instagram", "TikTok", "Twitch", "X (Twitter)"].map((platform,index) => (
            <button
              key={platform}
           className={`px-3 py-1 text-xs  hover:bg-blue-100 text-gray-800 bg-violet-100 rounded-full ${index == 0 && "bg-violet-400 text-white/90"}`}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      {/* 💵 Salary */}
      <div>
        <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
          <BadgeDollarSign size={14} /> Salary Range
        </h4>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            placeholder="Min"
            className="px-2 py-1 w-full border rounded text-sm"
          />
          <input
            type="number"
            placeholder="Max"
            className="px-2 py-1 w-full border rounded text-sm"
          />
        </div>
      </div>

      {/* 🛠 Skills */}
      <div>
        <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
          <Code size={14} /> Skills
        </h4>
        <div className="flex flex-wrap gap-2">
          {["Video Editing", "Thumbnail Design", "Script Writing", "SEO", "Social Media Mgmt"].map(
            (skill,index) => (
              <button
                key={skill}
               className={`px-3 py-1 text-xs  hover:bg-red-100  bg-red-100/50 rounded-full ${index == 2 && "bg-red-400 text-white/90 hover:bg-red-400 "}`}
              >
                {skill}
              </button>
            )
          )}
        </div>
      </div>

      {/* 📅 Posted */}
      <div>
        <h4 className="text-sm font-semibold mb-2 flex items-center gap-1">
          <CalendarClock size={14} /> Posted
        </h4>
        <div className="flex flex-col gap-2 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input type="radio" name="posted" value="24h" /> Last 24 hours
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="posted" value="7d" /> Last 7 days
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="posted" value="30d" /> Last 30 days
          </label>
        </div>
      </div>
    </aside>
  );
}
