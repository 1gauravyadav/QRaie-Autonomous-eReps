'use client'

import { motion } from 'framer-motion'
import { Users, Headphones, BarChart3, Truck, ArrowRight } from 'lucide-react'

export default function Marketplace() {
  const eReps = [
    {
      icon: Users,
      title: 'HR Automaton',
      description: 'Automates hiring, onboarding & payroll.',
      color: 'bg-blue-500',
      features: ['Recruitment', 'Onboarding', 'Payroll Management'],
    },
    {
      icon: Headphones,
      title: 'Customer Support Automaton',
      description: 'Resolves tickets & engages customers 24/7.',
      color: 'bg-green-500',
      features: ['24/7 Support', 'Ticket Resolution', 'Customer Engagement'],
    },
    {
      icon: BarChart3,
      title: 'Analytics Automaton',
      description: 'Generates real-time insights & dashboards.',
      color: 'bg-purple-500',
      features: ['Real-time Analytics', 'Dashboard Generation', 'Insights'],
    },
    {
      icon: Truck,
      title: 'Transportation Automaton',
      description: 'Optimizes fleet & logistics operations.',
      color: 'bg-orange-500',
      features: ['Fleet Optimization', 'Route Planning', 'Logistics Management'],
    },
  ]

  return (
    <section id="marketplace" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Explore the{' '}
            <span className="gradient-text">Galaxy of eReps™</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A growing marketplace of intelligent, enterprise-ready agents built to handle real business functions.
          </p>
        </motion.div>

        {/* eReps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {eReps.map((eRep, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-white border border-gray-200 rounded-2xl p-6 h-full hover-lift shadow-sm">
                {/* Icon */}
                <div className={`w-16 h-16 ${eRep.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <eRep.icon size={32} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {eRep.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {eRep.description}
                </p>

                {/* Features */}
                <div className="space-y-2">
                  {eRep.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Hover Effect */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="w-full bg-primary-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-primary-700 transition-colors duration-200">
                    Deploy Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center gap-2 mx-auto"
          >
            Browse Marketplace
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
