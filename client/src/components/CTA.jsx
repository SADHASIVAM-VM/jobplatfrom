import { Button } from "@/components/ui/button"

export default function CtaSection() {
  return (
    <section className="relative bg-[url('/brand_banner.jpeg')] bg-no-repeat bg-center bg-cover max-w-7xl mx-auto py-28 lg:my-14 rounded-4xl overflow-hidden">
      {/* Background faint shape */}
      <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
      <video
  src="/test.mp4"
  className="transform absolute  left-0  w-full h-auto object-cover z-0"
  autoPlay
  muted
  loop
/>
      </div>

      <div className="relative max-w-3xl mx-auto text-center px-6">
        <h2 className="text-3xl md:text-6xl font-bold mb-4 text-white">
          Start Your Journey<br />with <span className="text-yellow-400"> HireOne.</span> Today
        </h2>
        <p className="text-gray-300 mb-6 ">Lets do Now</p>
        <Button className="bg-white text-black hover:bg-gray-300 px-6 py-3 rounded-md">
          Get Started
        </Button>
      </div>
    </section>
  )
}
