import React from 'react'
import JobNavbarr from '../components/Navbar'
import SidebarFilters from '../components/SideBar'
import JobGrid from '../components/JobGrid'

const JobListing = () => {
  return (
    <div className=" min-h-screen">
      <div className="relative max-w-7xl mx-auto  p-6 grid grid-cols-1 md:grid-cols-[300px_1fr] gap-6">
       <div className="lg:sticky top-0 z-10">
         <SidebarFilters />
       </div>
        <div>
          <h2 className="text-2xl font-semibold mb-4">5,283 Jobs</h2>
          <JobGrid />
        </div>
      </div>
    </div>
  )
}

export default JobListing
