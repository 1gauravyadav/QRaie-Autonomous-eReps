'use client'

import { motion } from 'framer-motion'
import { Play, ArrowRight } from 'lucide-react'

export default function VideoSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              What is an{' '}
              <span className="gradient-text">Automaton?</span>
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              A simple explanation of how QRaie's eReps™ transform your company into a{' '}
              <span className="font-semibold text-primary-600">self-operating, AI-augmented enterprise</span>.
            </p>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Autonomous Operation:</span> Your eReps™ work independently, making decisions and executing tasks without constant supervision.
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Intelligent Adaptation:</span> They learn from your business patterns and continuously improve their performance.
                </p>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-6 h-6 bg-primary-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <p className="text-gray-700">
                  <span className="font-semibold">Seamless Integration:</span> Deploy them into your existing workflows without disrupting your current operations.
                </p>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors duration-200 flex items-center gap-2"
            >
              <Play size={20} />
              Watch the Video
            </motion.button>
          </motion.div>

          {/* Video Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-primary-100 to-purple-100 rounded-2xl p-8 shadow-2xl">
              {/* Video Placeholder */}
              <div className="relative bg-gray-900 rounded-xl overflow-hidden aspect-video mb-6">
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-colors duration-200"
                  >
                    <Play size={32} className="text-white ml-1" />
                  </motion.button>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/50 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-white text-sm font-medium">What is an Automaton?</p>
                    <p className="text-white/80 text-xs">Duration: 3:45</p>
                  </div>
                </div>
              </div>

              {/* Video Info */}
              <div className="text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Understanding QRaie's eReps™
                </h3>
                <p className="text-gray-600 text-sm">
                  Learn how autonomous AI agents can transform your business operations
                </p>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-primary-600 rounded-full opacity-20"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-purple-600 rounded-full opacity-20"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
