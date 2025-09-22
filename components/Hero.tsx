'use client'

import { motion } from 'framer-motion'
import { Play, ArrowRight, Shield, Zap, Users, CheckCircle } from 'lucide-react'

export default function Hero() {
  const highlights = [
    { icon: Shield, text: 'Enterprise-grade' },
    { icon: Zap, text: 'Intuitive' },
    { icon: Users, text: 'No-code Onboarding' },
    { icon: CheckCircle, text: 'Governed & Auditable' },
  ]

  return (
    <section id="home" className="pt-16 bg-gradient-to-br from-blue-50 via-white to-purple-50 min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-bold text-gray-900 mb-6"
          >
            Re-structure your{' '}
            <span className="gradient-text">business with AI</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed"
          >
            Use <span className="font-semibold text-primary-600">QRaie Autonomous eReps™</span> – Industry's first Agentic AI protocol.
            <br />
            Convert your business into a <span className="font-semibold text-primary-600">Native-AI enterprise</span> with <span className="font-semibold text-primary-600">QRaie Bridge™</span>.
          </motion.p>

          {/* Body Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Create enterprise-ready functional AI agents (eReps™) from a Galaxy of pre-existing eReps™.
            Deploy them as <span className="font-semibold">independent Automatons</span> inside your organization — to manage operations, 
            supervise projects, serve customers, and automate core business functions at scale.
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-700 transition-colors duration-200 flex items-center gap-2 shadow-lg"
            >
              Start
              <ArrowRight size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="border-2 border-primary-600 text-primary-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-primary-50 transition-colors duration-200 flex items-center gap-2"
            >
              <Play size={20} />
              Watch Video: What is an Automaton?
            </motion.button>
          </motion.div>

          {/* Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap justify-center gap-6"
          >
            {highlights.map((highlight, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 1 + index * 0.1 }}
                className="flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-200 shadow-sm"
              >
                <highlight.icon size={16} className="text-primary-600" />
                <span className="text-sm font-medium text-gray-700">{highlight.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
