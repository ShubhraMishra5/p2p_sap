'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Hero from '@/components/Hero'
import P2PProcess from '@/components/P2PProcess'
import ProcessSteps from '@/components/ProcessSteps'
import Features from '@/components/Features'
import FutureScope from '@/components/FutureScope'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <P2PProcess />
      <ProcessSteps />
      <Features />
      <FutureScope />
      <Footer />
    </main>
  )
}
