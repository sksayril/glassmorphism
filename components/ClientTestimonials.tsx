const testimonials = [
  {
    name: 'Sarah Johnson',
    title: 'CTO',
    company: 'TechInnovate Solutions',
    image: '👨‍💼',
  },
  {
    name: 'Michael Chen',
    title: 'CEO',
    company: 'InnovateCorp',
    image: '👩',
  },
  {
    name: 'David Martinez',
    title: 'Product Manager',
    company: 'CloudHive Solutions',
    image: '👨‍💼',
  },
  {
    name: 'Emily Roberts',
    title: 'VP of Engineering',
    company: 'DevDrive Systems',
    image: '👩',
  },
]

export default function ClientTestimonials() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium border border-purple-500/30">
              Client Stories
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Hear directly from leaders who have transformed their businesses with our solutions
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-strong rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <div className="relative mb-4">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-4xl mx-auto">
                  {testimonial.image}
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer hover:bg-white/30 transition-all">
                    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              <h3 className="text-white font-bold text-lg text-center mb-1">{testimonial.name}</h3>
              <p className="text-gray-400 text-sm text-center mb-1">{testimonial.title}</p>
              <p className="text-gray-500 text-xs text-center">{testimonial.company}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
