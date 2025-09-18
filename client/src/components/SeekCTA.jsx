import { Button } from "@/components/ui/button"
import cta from '../assets/cta.jpeg'

export default function SearchHeroSection() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center">
        
        {/* Left mockup */}
        
          <div className="flex justify-center bg-white rounded-2xl  p-4">
            <img src={cta} alt="" />
          </div>


        {/* Right text content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Search and get the job of your dreams
          </h1>
          <p className="text-gray-600 mb-8 max-w-lg">
            We are seeking a highly skilled and detail-oriented Search Specialist to join our team. 
            As a Search Specialist, you will play a crucial role in optimizing our search capabilities 
            and enhancing the overall user experience on our platform.
          </p>
          <Button className="bg-[#b0ade9] text-black hover:bg-violet-600 py-2 px-6">
            Get Started
          </Button>
        </div>

      </div>
    </section>
  )
}
