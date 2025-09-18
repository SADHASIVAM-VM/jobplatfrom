import React from 'react'
import ic1 from "../assets/socialIcon/Icons8/ic1.png"
import ic2 from "../assets/socialIcon/Icons8/ic2.png"
import ic3 from "../assets/socialIcon/Icons8/ic3.png"
import ic4 from "../assets/socialIcon/Icons8/ic4.png"
import ic5 from "../assets/socialIcon/Icons8/ic5.png"
import ic6 from "../assets/socialIcon/Icons8/ic6.png"
import ic7 from "../assets/socialIcon/Icons8/ic7.png"
import ic8 from "../assets/socialIcon/Icons8/ic8.png"
import ic9 from "../assets/socialIcon/Icons8/ic9.png"
import ic10 from "../assets/socialIcon/Icons8/ic10.png"
import ic11 from "../assets/socialIcon/Icons8/ic11.png"
import ic12 from "../assets/socialIcon/Icons8/ic12.png"
import ic13 from "../assets/socialIcon/Icons8/ic13.png"
import ic14 from "../assets/socialIcon/Icons8/ic14.png"
import ic15 from "../assets/socialIcon/Icons8/ic15.png"
import ic16 from "../assets/socialIcon/Icons8/ic16.png"




const BrandPartners = () => {
  return (

    <section className='relative overflow-hidden flex gap-4 max-w-7xl mx-auto py-16 lg:py-28'>

    <div className="bg-gradient-to-r from-white via-white to-transparent z-10 absolute top-0 left-0 w-20 md:w-36 h-full"></div>
    <div className='flex gap-16 hscroll whitespace-nowrap'>
      {
        [ic1, ic10, ic11, ic2, ic3, ic4,ic5, ic6, ic7,
            ic8, ic9, ic12, ic13, ic14, ic15, ic16
        ].map((e, index)=>(


            <img src={e} alt="" key={index} className='w-14 h-14 shrink-0 grayscae-100 hover:grayscale-0' />
        ))
      }
      {
        [ic1, ic10, ic11, ic2, ic3, ic4,ic5, ic6, ic7,
            ic8, ic9, ic12, ic13, ic14, ic15, ic16
        ].map((e,index)=>(


            <img src={e} alt="" key={index+1*3} className='w-14 h-14 shrink-0 graysce-100 hover:grayscale-0' />
        ))
      }
    </div>
    <div className="bg-gradient-to-l from-white via-white to-transparent z-10 absolute top-0 right-0 w-20 md:w-36 h-full"></div>
    

    </section>
  )
}

export default BrandPartners
