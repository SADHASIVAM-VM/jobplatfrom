import {
  User,
  Briefcase,
  Bookmark,
  Bell,
  Settings,
  Compass,
  FileCheck,
  SearchCheck
} from "lucide-react";

export default function CandidateDashboard() {
  // Example counts – these would come from props or API
  const totalApplications = 12;
  const matchingJobs = 8;

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      {/* 🟦 Hero */}
      <div className="relative max-w-7xl h-[300px] md:text-center flex justify-center flex-col mx-auto mb-6 p-6 rounded-xl shadow-sm overflow-hidden ">

       <video
  src="/vid.mp4"
  className="transform absolute -rotate-90 left-0  w-full h-auto object-cover z-0"
  autoPlay
  muted
  loop
/>
      <div className="absolute top-0 left-0  w-full h-full bg-black/40 z-10"></div>
        <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold bg-gradient-to-b from-white to-gray-500 text-transparent bg-clip-text z-40">
          Welcome to HireOne Portal!
        </h1>
        <p className="mt-2 text-gray-200 max-w-4xl mx-auto  md:text-3xl text-sm z-40">
          Discover job opportunities faster, track applications, and stay connected — all from one place.
        </p>
      </div>

    

      {/* 🔄 Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 👤 Info */}
        <div className="bg-white rounded-xl h-full  shadow-sm mb-3  from-transpraent border-2 border-red-100 p-6 bg-[url('https://img.uhdpaper.com/wallpaper/colorful-abstract-background-233@0@g-preview.jpg?dl')] overflow-hidden bg-center bg-cover">
          <h2 className="text-xl font-semibold text-gray-200 mb-2">Hello, John Doe 👋</h2>
          <p className="text-sm text-gray-300">Your personalized dashboard is ready.</p>
          <div className="mt-4">
            <p className="text-sm text-gray-300">📧 johndoe@email.com</p>
            <p className="text-sm text-gray-300">📍 New York, USA</p>
          </div>
        </div>

        {/* 🧭 Navigation */}
        <div className="grid  sm:grid-cols-2 gap-4">
              {/* 🔢 Stats */}
    
        <StatCard
          icon={<FileCheck size={24} className="text-blue-600" />}
          label="Total Applications"
          value={totalApplications}
        />
        <StatCard
          icon={<SearchCheck size={24} className="text-green-600" />}
          label="Matching Jobs"
          value={matchingJobs}
        />
   
          <NavBox icon={<Compass size={20} />} label="Job Suggestions" />
          <NavBox icon={<User size={20} />} label="Profile Settings" />
          <NavBox icon={<Briefcase size={20} />} label="Applied Jobs" />
          <NavBox icon={<Bookmark size={20} />} label="Saved Jobs" />
          <NavBox icon={<Bell size={20} />} label="Notifications" />
          <NavBox icon={<Settings size={20} />} label="Account Settings" />
        </div>
      </div>
    </div>
  );
}

// 🧱 Stat Card Component
function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white flex items-center gap-4 p-5 rounded-lg shadow-sm">
      <div className="p-3 bg-gray-100 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <h3 className="text-xl font-bold text-gray-800">{value}</h3>
      </div>
    </div>
  );
}

// 🧭 Navigation Box
function NavBox({ icon, label }) {
  return (
    <button className="flex items-center gap-3 w-full bg-white p-4 rounded-lg border hover:shadow-md transition">
      <div className="p-2 bg-gray-100 rounded">{icon}</div>
      <span className="text-[12px] md:text-sm font-medium text-gray-700">{label}</span>
    </button>
  );
}
