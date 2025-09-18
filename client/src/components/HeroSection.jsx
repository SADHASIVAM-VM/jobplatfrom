import React from "react"
import clsx from "clsx"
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


import wave from '../assets/inter.jpeg'
import { ShieldCheck } from "lucide-react"
const HeroSection = () => {
  return (
    <div className='flex flex-col lg:flex-row max-w-7xl mx-auto p-3 gap-6'>
        {/* content */}
        
      <div className="w-full lg:w-1/2 order-2 flex justify-center flex-col gap-3">
      <div className="inline-flex px-2 py-1 gap-2 rounded-3xl w-fit items-center bg-[#96ff69]/30 border border-[#e7e7e7] inset-0 ">
        <span className="bg-green-500 p-1 rounded-full w-5 h-5 flex items-center"><ShieldCheck className="w-8 text-green-200"/></span> 
          <p className="text-sm">100% secure and reliable</p>
        </div>
      <h1 className='font-[800]'>Find Your Dream Creator And Join With Them</h1>
      <p className='max-w-xl mx-start'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Excepturi molestias consequuntur voluptatem nam ex temporibus accusantium, laudantium sit beatae quibusdam totam impedit? Ea, cum non.</p>

      <div className="">
        <h4 className='text-xl font-bold' >Joined over 350k+ users</h4>
        <div className="flex ">
            <p className='bg-blue-100 w-8 h-8 rounded-full'></p>
            <p className='bg-green-100 w-8 h-8 rounded-full -ml-2'></p>
            <p className='bg-yellow-100 w-8 h-8  -ml-2 rounded-full'></p>
            <p className='bg-red-100 w-8 h-8  -ml-2 rounded-full'></p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-5 md:max-w-2xl">
        <button className="border rounded-xl border-black text-sm p-3">Candidate</button>
        <button className="text-black rounded-xl bg-[#b0ade9] text-sm p-3">Recuritor</button>
      </div>
      
      </div>

      {/* img */}
      <div className="max-w-2xl mx-auto flex items-center lg:w-1/2 lg:order-2 min-h-[600px] ">
        {/* <img src={wave} alt="" /> */}
              <IntegrationsHalo
        centerLogo="/logos/your-core-logo.svg"
        icons={[
          ic1, ic2, ic3, ic4, ic5, ic6, ic7, ic8,
          ic9, ic10, ic11, ic12, ic13, ic14, ic15, ic16
        ]}
        ringCount={4}
        size={300}
        ringGap={50}
        startRadius={140}
      />

      </div>
    </div>
  )
}

export default HeroSection

// components/integrations-halo.tsx
export  function IntegrationsHalo({
  centerLogo,
  icons,
  ringCount = 4,
  size = 720,
  ringGap = 80,
  startRadius = 120,
}) {
  // Distribute icons as evenly as possible across rings
  const perRing = Array.from({ length: ringCount }, () => 0)
  for (let i = 0; i < icons.length; i++) perRing[i % ringCount]++

  // Build positional data
  const rings = perRing.map((count, ringIndex) => {
    const radius = startRadius + ringGap * ringIndex
    const items = Array.from({ length: count }).map((_, i) => {
      const angle = (i / count) * Math.PI * 2 + (ringIndex % 2 === 0 ? 0 : Math.PI / count) // stagger rings
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      return { x, y, angle }
    })
    return { radius, items }
  })

  return (
    <div
      className="relative mx-auto select-none max-w-2xl"
      style={{ width: size, height: size }}
    >
      {/* faint background dots */}
      <div className="absolute inset-0 rounded-[36px] opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgba(0,0,0,0.06) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage: "radial-gradient(circle at center, black 55%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(circle at center, black 55%, transparent 80%)",
        }}
      />

      {/* rings */}
      {rings.map((r, i) => (
        <div
          key={`ring-${i}`}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border"
          style={{
            width: r.radius * 2,
            height: r.radius * 2,
            borderColor: i % 2 === 0 ? "rgba(255,101,0,0.25)" : "rgba(255,101,0,0.12)",
          }}
        />
      ))}

      {/* center logo card */}
      <div className="absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2">
        <div className="relative rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          <div className="absolute -right-3 -bottom-3 h-full w-full rounded-full bg-[#ff5c00]/20 blur-[1px]" />
          <div className="relative flex h-40 w-40 items-center justify-center rounded-full border">
            <h4 className="text-xl font-bold">hireone.</h4>
          </div>
        </div>
      </div>

      {/* icons on rings */}
      {rings.map((r, ringIndex) =>
        r.items.map((pos, j) => {
          const idx = rings
            .slice(0, ringIndex)
            .reduce((acc, rr) => acc + rr.items.length, 0) + j
          const src = icons[idx]
          return (
            <div
              key={`icon-${ringIndex}-${j}`}
              className={clsx(
                "absolute z-20 grid place-items-center rounded-2xl bg-white",
                "shadow-[0_12px_30px_rgba(0,0,0,0.08)]",
                "border"
              )}
              style={{
                width: 64,
                height: 64,
                left: "50%",
                top: "50%",
                transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px)) rotate(${(pos.angle * 180) / Math.PI}deg)`,
               
              }}
            >
              <img src={src} alt="" className="-rotate-[var(--rot)] h-8 w-8 object-contain" />
            </div>
          )
        })
      )}

      {/* subtle orbit highlight */}
      <div className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,102,0,0.18) 2px, transparent 180px)",
        }}
      />
      <style>{`
        @keyframes floatY {
          0%, 100% { transform: translate(var(--x,0), var(--y,0)) rotate(var(--r,0)); }
        }
      `}</style>
      {/* local keyframes to create soft vertical bob without breaking the position */}
      <style>{`
        @keyframes floatY {
          0% { transform: translate(-50%, -50%) }
          50% { transform: translate(calc(-50% + 0px), calc(-50% - 6px)) }
          100% { transform: translate(-50%, -50%) }
        }
      `}</style>
    </div>
  )
}
