import React from 'react'

const Footer = () => {
  return (
 
      <footer className="bg-gray-900 text-gray-300 py-16">
        <div className="max-w-7xl mx-auto p-3 lg:p-0 ">
          {/* Row 1 */}
          <div className="grid md:grid-cols-3 gap-8 pb-8 border-b border-gray-700">
            {/* About */}
            <div>
              <h3 className="text-white font-bold mb-4">About Hireone</h3>
              <p className="text-sm">
                Hireone. connects top talent with world-class companies.
                Find remote, hybrid, and on-site opportunities tailored to you.
              </p>
            </div>

            {/* Useful Links */}
            <div>
              <h3 className="text-white font-bold mb-4">Useful Links</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-white">Employers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>

<div className="flex gap-5 flex-col">
            {/* Social Media */}
            <div>
              <h3 className="text-white font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#"><img src="https://img.icons8.com/?size=32&id=118640&format=png" alt="TikTok" /></a>
                <a href="#"><img src="https://img.icons8.com/?size=32&id=32323&format=png" alt="Instagram" /></a>
                <a href="#"><img src="https://img.icons8.com/?size=32&id=19318&format=png" alt="YouTube" /></a>
                <a href="#"><img src="https://img.icons8.com/?size=32&id=18103&format=png" alt="Twitch" /></a>
              </div>
            </div>

            {/* subscription */}
            <div className="relative">
                <input type="text" className='w-full border border-white p-2 rounded-2xl' />
                <button className='absolute text-black text-xs -translate-x-[103%] translate-y-[15%] bg-[#b0ade9] p-2 rounded-xl'>Subscribe</button>
            </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="flex flex-col md:flex-row justify-between items-center py-6 text-sm text-gray-500">
            <span>© {new Date().getFullYear()} HireOne. All rights reserved.</span>
            <span className="mt-2 md:mt-0">Made with ❤️ for job seekers</span>
          </div>
        </div>
      </footer>
  )
}

export default Footer
