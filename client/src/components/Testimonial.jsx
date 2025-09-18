import { Star, User2Icon } from "lucide-react"

const testimonials = [
  { id: 1, name: "Alice Johnson", text: "This platform made job hunting so easy! I found my dream role in just two weeks." },
  { id: 2, name: "Michael Lee", text: "Clean UI, excellent job filters, and amazing opportunities from top companies." },
  { id: 3, name: "Sophia Carter", text: "I love how fast and intuitive the search is — definitely a game changer." },
  { id: 4, name: "Daniel Kim", text: "The alerts feature helped me apply to jobs before they even got popular!" },
  { id: 5, name: "Emma Brown", text: "Simple, beautiful, and effective. Found a remote role without stress." },
  { id: 6, name: "James Smith", text: "Best job portal I've used in years. Highly recommend to any job seeker." },
  { id: 7, name: "Olivia Wilson", text: "Love the variety of companies and clear job descriptions." },
  { id: 8, name: "Liam Davis", text: "The onboarding process for employers is just as smooth as for candidates." },
  ]

export default function Testimonial() {
  return (
    <>
      {/* Testimonials */}
      <section className="bg-blue-50/70 rounded-3xl max-w-7xl mx-auto  py-16 mt-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            What Our Users Say
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((review, index) => (
                <>
                
                   { index == 4 && <div key={index*2} className="min-h-44 p-6  transition items-center flex">
                   
                   <h1 className="text-black/70">Over <span className="text-violet-500">10K+</span> users Reviewed </h1></div>}

                    <div
                key={review.id}
                className="bg-blue-100/60 p-6 rounded-lg  transition"
              >
                <div className="flex gap-1 text-yellow-400 mb-3">
                  {Array(5).fill(0).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" color="gray" />
                  ))}
                </div>
                <p className="text-black mb-4">"{review.text}"</p>
                <p className="font-semibold text-gray-900 flex gap-3 items-center"><User2Icon size={18} />{review.name}</p>
              </div>
                </>
              
            ))}
          </div>
        </div>
      </section>

      
    </>
  )
}
