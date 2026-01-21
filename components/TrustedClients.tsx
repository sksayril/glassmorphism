const clients = [
  {
    initials: 'GFC',
    name: 'Global Finance Corp',
    industry: 'Banking & Finance',
    satisfaction: '98%',
    partnership: '3+ yrs Partnership',
    color: 'from-blue-500 to-blue-600',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    initials: 'HTS',
    name: 'HealthTech Solutions',
    industry: 'Healthcare',
    satisfaction: '99%',
    partnership: '5+ yrs Partnership',
    color: 'from-green-500 to-green-600',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    initials: 'RMI',
    name: 'RetailMax Inc',
    industry: 'E-Commerce',
    satisfaction: '97%',
    partnership: '4+ yrs Partnership',
    color: 'from-pink-500 to-pink-600',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    initials: 'ELP',
    name: 'EduLearn Platform',
    industry: 'Education',
    satisfaction: '96%',
    partnership: '2+ yrs Partnership',
    color: 'from-orange-500 to-orange-600',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    initials: 'ADS',
    name: 'AutoDrive Systems',
    industry: 'Automotive',
    satisfaction: '98%',
    partnership: '3+ yrs Partnership',
    color: 'from-blue-500 to-cyan-500',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    initials: 'PTV',
    name: 'PrimeTech Ventures',
    industry: 'Real Estate',
    satisfaction: '99%',
    partnership: '6+ yrs Partnership',
    color: 'from-purple-500 to-purple-600',
    icon: (
      <svg className="w-24 h-24 opacity-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
]

export default function TrustedClients() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Trusted by Industry Leaders Worldwide
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Partnering with innovative companies across diverse industries to drive digital transformation
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="glass-strong rounded-2xl p-6 relative overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02]"
            >
              <div className="absolute top-0 right-0 text-white/5">
                {client.icon}
              </div>
              <div className="relative z-10">
                <div className={`w-16 h-16 bg-gradient-to-br ${client.color} rounded-xl flex items-center justify-center text-white font-bold text-lg mb-4`}>
                  {client.initials}
                </div>
                <h3 className="text-white font-bold text-lg mb-1">{client.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{client.industry}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div>
                    <p className="text-2xl font-bold text-white">{client.satisfaction}</p>
                    <p className="text-xs text-gray-400">Satisfaction</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-white">{client.partnership}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
