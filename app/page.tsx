import { Hero } from '@/components/hero'
import {
  TheRealProblem,
  TheDifference,
  WhatActuallyChanges,
  HowItWorks,
  CurrentlyTeaching,
  TheHonestTruth,
  WhoGetsTheMost,
  WhatWereNot,
  ThePitch,
} from '@/components/sections'
import { Footer } from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <TheRealProblem />
      <TheDifference />
      <WhatActuallyChanges />
      <HowItWorks />
      <CurrentlyTeaching />
      <TheHonestTruth />
      <WhoGetsTheMost />
      <WhatWereNot />
      <ThePitch />
      <Footer />
    </main>
  )
}

