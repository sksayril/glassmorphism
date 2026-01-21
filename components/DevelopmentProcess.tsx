const steps = [
  {
    number: '01',
    title: 'Requirement Analysis',
    description: 'Deep dive into your Business goals, user needs, and technical requirements to create a comprehensive project roadmap.',
    color: 'from-blue-500 to-blue-600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    side: 'right',
  },
  {
    number: '02',
    title: 'Solution Architecture',
    description: 'Design scalable, secure system architecture with technology stack selection and infrastructure planning.',
    color: 'from-pink-500 to-pink-600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z" />
      </svg>
    ),
    side: 'left',
  },
  {
    number: '03',
    title: 'Agile Development',
    description: 'Iterative development with regular sprints, continuous integration, and frequent stakeholder feedback.',
    color: 'from-orange-500 to-orange-600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    side: 'right',
  },
  {
    number: '04',
    title: 'QA & Security Testing',
    description: 'Rigorous testing including functional, performance, security, and user acceptance testing protocols.',
    color: 'from-green-500 to-green-600',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    side: 'left',
  },
  {
    number: '05',
    title: 'Deployment & Support',
    description: 'Seamless deployment to production with ongoing monitoring, maintenance, and continuous improvement.',
    color: 'from-blue-600 to-blue-700',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    side: 'right',
  },
]

export default function DevelopmentProcess() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-teal-500/20 text-teal-400 rounded-full text-sm font-medium border border-teal-500/30">
              Our Process
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Structured Development Approach
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From concept to deployment, we follow a proven methodology that ensures quality, transparency, and timely delivery.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Central Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 via-pink-500 via-orange-500 via-green-500 to-blue-600 hidden lg:block"></div>

          {/* Steps */}
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  step.side === 'left' ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Step Card */}
                <div className={`w-full lg:w-5/12 ${step.side === 'left' ? 'lg:mr-auto' : 'lg:ml-auto'}`}>
                  <div className="glass-strong rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                    <div className={`flex items-center space-x-3 mb-3 ${
                      step.side === 'left' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}>
                      <div className={`w-10 h-10 bg-gradient-to-br ${step.color} rounded-lg flex items-center justify-center text-white`}>
                        {step.icon}
                      </div>
                      <h3 className="text-white font-bold text-xl">{step.title}</h3>
                    </div>
                    <p className="text-gray-400 leading-relaxed">{step.description}</p>
                  </div>
                </div>

                {/* Central Numbered Square */}
                <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-16 h-16 bg-gradient-to-br ${step.color} rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg`}>
                    {step.number}
                  </div>
                </div>

                {/* Spacer for mobile */}
                <div className="lg:hidden w-full"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
