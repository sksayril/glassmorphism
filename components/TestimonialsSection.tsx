const testimonials = [
  {
    quote: 'The team delivered an exceptional mobile app that exceeded our expectations. Their attention to detail and commitment to quality is unmatched. We saw a 200% increase in user engagement within the first month.',
    name: 'Jennifer Williams',
    title: 'Director of Digital Strategy',
    image: '👩',
  },
  {
    quote: 'Working with NEUVO WEBTECH transformed our business operations. Their cloud migration strategy saved us 40% on infrastructure costs while improving performance significantly.',
    name: 'Robert Thompson',
    title: 'CTO',
    image: '👨',
  },
  {
    quote: 'The custom ERP solution they built for us streamlined our entire workflow. What used to take days now takes hours. Their support team is always responsive and helpful.',
    name: 'Maria Garcia',
    title: 'Operations Manager',
    image: '👩',
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-medium border border-blue-500/30">
              Testimonials
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Read what our clients have to say about their experience working with us
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="glass-strong rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 relative"
            >
              <div className="absolute top-4 left-4 text-4xl text-white/10 font-serif">"</div>
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-300 leading-relaxed mb-6 relative z-10">{testimonial.quote}</p>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-2xl">
                  {testimonial.image}
                </div>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-gray-400 text-sm">{testimonial.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
