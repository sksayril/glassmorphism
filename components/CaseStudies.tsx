'use client'

import { useState } from 'react'

const categories = ['All', 'Web Application', 'Mobile App', 'Enterprise Software', 'SaaS Platform', 'Data Analytics', 'IoT Solution']

const caseStudies = [
  {
    category: 'Web Application',
    title: 'E-Commerce Platform Redesign',
    description: 'Complete overhaul of legacy e-commerce system with modern architecture and enhanced user experience.',
    tags: ['React', 'Next.js', 'Node.js', 'MongoDB', 'AWS'],
    metrics: [
      { label: 'Performance', value: '100%' },
      { label: 'Conversion', value: '40%' },
      { label: 'Users', value: '2M' },
    ],
    image: '🖥️',
  },
  {
    category: 'Mobile App',
    title: 'Healthcare Management System',
    description: 'Comprehensive mobile solution for patient management, appointments, and telemedicine capabilities.',
    tags: ['Flutter', 'Firebase', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'Uptime', value: '99.9%' },
      { label: 'Users', value: '500K+' },
      { label: 'Rating', value: '4.9★' },
    ],
    image: '📱',
  },
  {
    category: 'Enterprise Software',
    title: 'FinTech Mobile Application',
    description: 'Secure banking app with real-time transactions, biometric authentication, and investment tracking.',
    tags: ['React Native', 'Python', 'Django', 'PostgreSQL', 'AWS'],
    metrics: [
      { label: 'Security', value: '100%' },
      { label: 'Transactions', value: '1M+' },
      { label: 'Rating', value: '4.8★' },
    ],
    image: '💳',
  },
  {
    category: 'SaaS Platform',
    title: 'Enterprise CRM Solution',
    description: 'Custom CRM platform with AI-powered insights, automation, and seamless integrations.',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'Redis', 'Docker'],
    metrics: [
      { label: 'Efficiency', value: '60%' },
      { label: 'Clients', value: '10K+' },
      { label: 'Uptime', value: '99.8%' },
    ],
    image: '💼',
  },
  {
    category: 'Data Analytics',
    title: 'AI-Powered Analytics Dashboard',
    description: 'Real-time business intelligence platform with predictive analytics and custom reporting.',
    tags: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'Kubernetes'],
    metrics: [
      { label: 'Insights', value: 'Real-time' },
      { label: 'Accuracy', value: '95%' },
      { label: 'Users', value: '5K+' },
    ],
    image: '📊',
  },
  {
    category: 'IoT Solution',
    title: 'IoT Smart Building System',
    description: 'Integrated IoT platform for building automation, energy management, and predictive maintenance.',
    tags: ['IoT', 'Python', 'React', 'MongoDB', 'AWS IoT'],
    metrics: [
      { label: 'Energy Saved', value: '30%' },
      { label: 'Devices', value: '50K+' },
      { label: 'Efficiency', value: '85%' },
    ],
    image: '🏢',
  },
]

export default function CaseStudies() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredStudies = activeCategory === 'All'
    ? caseStudies
    : caseStudies.filter(study => study.category === activeCategory)

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Featured Case Studies
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Showcasing innovative projects that deliver measurable business impact across industries
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                  : 'glass text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Case Study Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStudies.map((study, index) => (
            <div
              key={index}
              className="glass-strong rounded-2xl overflow-hidden hover:bg-white/10 transition-all duration-300 transform hover:scale-[1.02] group"
            >
              <div className="h-48 bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-6xl">
                {study.image}
              </div>
              <div className="p-6">
                <h3 className="text-white font-bold text-xl mb-2">{study.title}</h3>
                <p className="text-gray-400 text-sm mb-4 leading-relaxed">{study.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {study.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 border border-white/10"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between mb-4 pt-4 border-t border-white/10">
                  {study.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="text-center">
                      <p className="text-lg font-bold text-white">{metric.value}</p>
                      <p className="text-xs text-gray-400">{metric.label}</p>
                    </div>
                  ))}
                </div>

                <button className="w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-white font-medium flex items-center justify-center space-x-2 transition-all group-hover:border-blue-500">
                  <span>View Details</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
