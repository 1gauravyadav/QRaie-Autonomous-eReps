'use client'

import { motion } from 'framer-motion'
import { Users, Headphones, BarChart3, Truck } from 'lucide-react'

export default function UseCases() {
  const useCases = [
    {
      icon: Users,
      title: 'HR',
      description: 'Automate recruiting, onboarding, and workforce tasks.',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
      examples: ['Resume Screening', 'Interview Scheduling', 'Employee Onboarding', 'Performance Reviews'],
    },
    {
      icon: Headphones,
      title: 'Customer Support',
      description: 'Deliver instant, always-on service.',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
      examples: ['24/7 Chat Support', 'Ticket Routing', 'FAQ Automation', 'Customer Feedback'],
    },
    {
      icon: BarChart3,
      title: 'Analytics',
      description: 'Generate reports, predictions, and insights instantly.',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
      examples: ['Real-time Dashboards', 'Predictive Analytics', 'Custom Reports', 'Data Visualization'],
    },
    {
      icon: Truck,
      title: 'Transportation & Logistics',
      description: 'Coordinate operations in real-time.',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
      examples: ['Route Optimization', 'Fleet Management', 'Inventory Tracking', 'Delivery Scheduling'],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-purple-50">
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
            Use Cases / Industries
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Restructure your business operations with AI in any industry
          </p>
        </motion.div>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className={`${useCase.bgColor} p-8 rounded-2xl h-full hover-lift`}>
                {/* Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 ${useCase.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <useCase.icon size={32} className={useCase.color} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">
                      {useCase.title}
                    </h3>
                    <p className="text-gray-600">
                      {useCase.description}
                    </p>
                  </div>
                </div>

                {/* Examples */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-gray-900 mb-3">Key Applications:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {useCase.examples.map((example, exampleIndex) => (
                      <div key={exampleIndex} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                        <span className="text-sm text-gray-700">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className={`w-full ${useCase.color.replace('text-', 'bg-').replace('-600', '-600')} text-white py-2 px-4 rounded-lg font-medium hover:opacity-90 transition-opacity duration-200`}>
                    Learn More
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Industry?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Whether you're in HR, customer service, analytics, or logistics, QRaie's eReps™ can revolutionize your operations.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200"
            >
              Explore Solutions
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
