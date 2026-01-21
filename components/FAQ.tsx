'use client'

import { useState } from 'react'

const categories = [
  { name: 'General', count: 5, icon: '📋', active: true },
  { name: 'Pricing', count: 3, icon: '💰' },
  { name: 'Technical', count: 7, icon: '⚙️' },
  { name: 'Support', count: 4, icon: '🎧' },
]

const faqs = [
  {
    category: 'General',
    question: 'What is the typical timeline for a custom software development project?',
    answer: 'Project timelines vary based on complexity and requirements. A simple web application typically takes 2-3 months, while complex enterprise solutions may take 6-12 months. We provide detailed timelines during the discovery phase and maintain transparent communication throughout the project.',
    icon: '📋',
  },
  {
    category: 'Pricing',
    question: 'What pricing models do you offer?',
    answer: 'We offer flexible pricing models including fixed-price projects, time and materials, and dedicated team models. The best approach depends on your project requirements and budget. Contact us for a customized quote.',
    icon: '💰',
  },
  {
    category: 'Technical',
    question: 'How do you ensure the security of our data and applications?',
    answer: 'We follow industry best practices including encryption, secure coding standards, regular security audits, and compliance with standards like GDPR, HIPAA, and SOC 2. All team members undergo security training.',
    icon: '🔒',
  },
  {
    category: 'General',
    question: 'Do you provide ongoing maintenance and support?',
    answer: 'Yes, we offer comprehensive maintenance and support packages including bug fixes, security updates, performance optimization, and feature enhancements. Support is available 24/7 for critical issues.',
    icon: '📋',
  },
  {
    category: 'Technical',
    question: 'What technologies do you specialize in?',
    answer: 'We work with a wide range of modern technologies including React, Angular, Vue.js, Node.js, Python, .NET, cloud platforms (AWS, Azure, GCP), and mobile frameworks (Flutter, React Native).',
    icon: '⚙️',
  },
  {
    category: 'Support',
    question: 'What is your response time for support requests?',
    answer: 'Response times vary by priority: Critical issues (1 hour), High priority (4 hours), Medium priority (24 hours), Low priority (48 hours). We have dedicated support teams available around the clock.',
    icon: '🎧',
  },
]

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState('General')
  const [expandedIndex, setExpandedIndex] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = faq.category === activeCategory
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium border border-purple-500/30">
              FAQ
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Got Questions? We&apos;ve Got Answers
          </h2>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Everything you need to know about our services, processes, and partnerships
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <svg
                className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <div className="space-y-2 mb-6">
              {categories.map((category) => (
                <button
                  key={category.name}
                  onClick={() => setActiveCategory(category.name)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeCategory === category.name
                      ? 'bg-gradient-to-r from-purple-500 to-purple-600 text-white'
                      : 'glass text-white hover:bg-white/10'
                  }`}
                >
                  <span className="text-xl">{category.icon}</span>
                  <span className="flex-1 text-left">{category.name}</span>
                  <span className="text-sm opacity-75">({category.count})</span>
                </button>
              ))}
            </div>

            <div className="glass-strong rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-3">
                <span className="text-2xl">💬</span>
                <h4 className="text-white font-semibold">Still have questions?</h4>
              </div>
              <p className="text-gray-400 text-sm mb-4">Our team is here to help you 24/7</p>
              <button className="w-full py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all">
                Contact Support
              </button>
            </div>
          </div>

          {/* FAQ Items */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {filteredFaqs.map((faq, index) => {
                const globalIndex = faqs.indexOf(faq)
                const isExpanded = expandedIndex === globalIndex
                return (
                  <div
                    key={index}
                    className="glass-strong rounded-xl overflow-hidden"
                  >
                    <button
                      onClick={() => setExpandedIndex(isExpanded ? -1 : globalIndex)}
                      className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-all"
                    >
                      <div className="flex items-center space-x-4 flex-1">
                        <span className="text-2xl">{faq.icon}</span>
                        <span className="text-white font-medium">{faq.question}</span>
                      </div>
                      <svg
                        className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'transform rotate-180' : ''}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </button>
                    {isExpanded && (
                      <div className="px-6 pb-6 pt-0">
                        <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {filteredFaqs.length === 0 && (
              <div className="glass-strong rounded-xl p-12 text-center">
                <p className="text-gray-400">No FAQs found matching your search.</p>
              </div>
            )}

            <div className="mt-8 glass-strong rounded-xl p-6 text-center">
              <h4 className="text-white font-semibold mb-2">Didn&apos;t find what you&apos;re looking for?</h4>
              <p className="text-gray-400 text-sm mb-4">Our experts are ready to answer any questions you have about your project.</p>
              <button className="px-6 py-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white font-medium rounded-lg hover:from-purple-600 hover:to-purple-700 transition-all">
                Schedule a Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
