'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Clock, CheckCircle } from 'lucide-react'

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-purple-700 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {/* Main Headline */}
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Ready to restructure your business with AI?
          </h2>

          {/* Subtext */}
          <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto">
            Transform your operations with industry's first Agentic AI protocol
          </p>

          {/* CTA Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-white text-primary-600 px-12 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 transition-colors duration-200 flex items-center gap-3 mx-auto mb-8 shadow-2xl"
          >
            Start Now → Create My Organization
            <ArrowRight size={24} />
          </motion.button>

          {/* Time Promise */}
          <div className="flex items-center justify-center gap-2 text-white/80 mb-8">
            <Clock size={20} />
            <span className="text-lg">It takes less than 5 minutes to begin.</span>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center gap-8 text-white/70">
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              <span>Enterprise-grade security</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={16} />
              <span>24/7 support</span>
            </div>
          </div>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full blur-lg"></div>
      </div>
    </section>
  )
}
