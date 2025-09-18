import { Bell, Bookmark, LucideSearch, MessageCircleMoreIcon, Settings, User2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const JobNavbarr = () => {
  return (
    <div className="flex bg-black/90 lg:rounded-full  px-4 items-center max-w-7xl mx-auto py-3 justify-between mb-2 gap-2">
  {/* Logo */}
  <div className="flex-shrink-0 ">
    <img
      className="dark:invert"
      width={28}
      src="/vite.svg"
      alt="Next.js logo"
  
      priority
    />

  </div>

<div className="flex gap-3">
  {
    ['Jobs', 'About', 'Dashboard'].map((e, index)=>(
      <a key={index} href={e.toLowerCase()} className='text-white text-sm '>{e}</a>
    ))
  }
</div>
  
  {/* Profile Icons */}
  <div className="px-5 flex items-center gap-3  rounded-3xl p-1 md:py-2 md:px-3">
    <ul className="flex gap-2 text-sm font-medium ">
        <li className='rounded-full p-2 bg-white border hover:border-red-400 duration-300 trans border-red-100'><MessageCircleMoreIcon size={'16px'} color='red' opacity={.5}/></li>
        <li className='rounded-full p-2 bg-white border border-red-100'><Bell size={'16px'} color='red' opacity={.5}/> </li>
        <li className='rounded-full p-2 bg-white border border-red-100'><Bookmark size={'16px'} color='red' opacity={.5}/></li>
        <li className='rounded-full p-2 bg-white border border-red-100'><Settings size={'16px'} color='red' opacity={.5}/></li>

        <li className='rounded-full p-2 bg-white border border-red-100'><User2 size={'16px'}/></li>
      
    </ul>
  </div>
</div>

  )
}

export default JobNavbarr
