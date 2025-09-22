'use client'

import { motion } from 'framer-motion'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import HowItWorks from '@/components/HowItWorks'
import WhyQRaie from '@/components/WhyQRaie'
import Marketplace from '@/components/Marketplace'
import UseCases from '@/components/UseCases'
import VideoSection from '@/components/VideoSection'
import Benefits from '@/components/Benefits'
import FAQ from '@/components/FAQ'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <Hero />
      <HowItWorks />
      <WhyQRaie />
      <Marketplace />
      <UseCases />
      <VideoSection />
      <Benefits />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
