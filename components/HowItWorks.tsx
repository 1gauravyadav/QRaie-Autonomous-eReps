'use client'

import { motion } from 'framer-motion'
import { ArrowRight, UserPlus, Search, Rocket } from 'lucide-react'

export default function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: 'Quick Onboarding',
      description: 'Provide basic company info → create your organization in minutes.',
      color: 'bg-blue-500',
    },
    {
      icon: Search,
      title: 'Pick or Create Agents',
      description: 'Choose from the Galaxy marketplace or generate your own autonomous eReps™.',
      color: 'bg-purple-500',
    },
    {
      icon: Rocket,
      title: 'Deploy & Monitor',
      description: 'Launch them into your workflow. Agents work safely, autonomously, and at scale — while you maintain full visibility and control.',
      color: 'bg-green-500',
    },
  ]

  return (
    <section id="how-it-works" className="py-20 bg-white">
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
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your business into an AI-native enterprise in just 3 simple steps
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              {/* Step Number */}
              <div className="relative mb-8">
                <div className={`w-20 h-20 ${step.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <step.icon size={32} className="text-white" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {index + 1}
                </div>
              </div>

              {/* Step Content */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {step.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {step.description}
              </p>

              {/* Arrow (except for last step) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-full w-12 h-0.5 bg-gray-300 transform translate-x-6">
                  <ArrowRight size={16} className="text-gray-400 absolute right-0 top-1/2 transform -translate-y-1/2" />
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center gap-2 mx-auto"
          >
            Learn More on How it Works
            <ArrowRight size={16} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
