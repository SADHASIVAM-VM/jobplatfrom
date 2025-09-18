
import { Bookmark } from "lucide-react";
import { saved } from "../data/jobs";



export default function SavedJobs() {
  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-6">Saved Jobs</h1>
        <div className="grid gap-4 lg:grid-cols-2">
          {saved.map((job) => (
            <SavedJobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
}





export function SavedJobCard({ job }) {
     const statusColors = {
  Pending: "bg-yellow-100 text-yellow-700",
  Reviewing: "bg-blue-100 text-blue-700",
  Accepted: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-600"
};
  return (
    <div className="border p-5 rounded-lg bg-white hover:shadow-md transition-all relative">
      {/* Logo & Info */}
      <div className="flex items-center gap-4">
        <img src={job.logo} alt={job.company} className="w-10 h-10 rounded" />
        <div>
          <h3 className="font-semibold text-lg">{job.title}</h3>
          <p className="text-sm text-gray-500">{job.company} • {job.location}</p>
        </div>
      </div>

      {/* Salary & Saved Date */}
      <div className="mt-3 flex justify-between text-sm text-gray-600">
        <p>{job.salary}</p>
        <p className="text-xs text-gray-400">Saved: {job.dateSaved}</p>
      </div>

      {/* Status */}
      <div className="mt-3">
        <span
          className={`inline-block text-xs px-3 py-1 rounded-full font-medium ${statusColors[job.status]}`}
        >
          {job.status}
        </span>
      </div>

      {/* Bookmark Icon */}
      <span className="absolute top-3 right-3 text-blue-500">
        <Bookmark size={18} fill="currentColor" />
      </span>
    </div>
  );
}
