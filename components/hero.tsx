'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
}

export function Hero() {
  return (
    <section className="relative overflow-hidden py-28 md:py-44">
      {/* Radial glow background */}
      <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-accent/8 blur-[150px] pointer-events-none" />
      <div className="absolute -left-40 -bottom-40 h-[500px] w-[500px] rounded-full bg-accent/6 blur-[150px] pointer-events-none" />

      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="space-y-8"
          >
            <motion.h1
              variants={fadeInUp}
              className="font-display text-[2.75rem] md:text-6xl lg:text-[5.25rem] leading-[1.05] tracking-[-0.02em] text-foreground"
            >
              What If You Actually{' '}
              <span className="relative inline-block">
                <span className="gradient-text">Understood</span>
                <span className="absolute bottom-[-0.25rem] md:bottom-[-0.5rem] left-0 h-[0.75rem] md:h-4 w-full rounded-sm bg-gradient-to-r from-accent/15 to-accent-secondary/10" />
              </span>{' '}
              It?
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl"
            >
              Not memorized it for the test. Not faked your way through it. Actually got it. That's what we're building.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Button size="lg" withArrow className="group w-full sm:w-auto">
                Try It Free
              </Button>
            </motion.div>
          </motion.div>

          {/* Animated Hero Graphic */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="relative hidden lg:block h-[500px]"
          >
            <div className="relative w-full h-full">
              {/* Rotating outer ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0 border-2 border-dashed border-accent/20 rounded-full"
              />

              {/* Floating cards */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-20 left-10 w-24 h-24 bg-gradient-to-br from-accent/20 to-accent-secondary/10 rounded-2xl shadow-lg backdrop-blur-sm"
              />
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-20 right-10 w-32 h-32 bg-gradient-to-br from-accent-secondary/20 to-accent/10 rounded-3xl shadow-xl backdrop-blur-sm"
              />
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-1/2 right-20 w-20 h-20 bg-gradient-to-br from-accent/15 to-accent-secondary/15 rounded-xl shadow-md backdrop-blur-sm"
              />

              {/* Geometric shapes */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-to-br from-accent to-accent-secondary rounded-full shadow-accent-lg" />
              <div className="absolute top-10 right-1/3 w-12 h-12 bg-accent/30 rounded-lg rotate-45 shadow-lg" />
              <div className="absolute bottom-1/4 left-1/4 w-8 h-8 bg-accent-secondary/40 rounded-full" />

              {/* Decorative dot grid */}
              <div className="absolute top-1/4 right-1/4 grid grid-cols-3 gap-2">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div key={i} className="w-2 h-2 rounded-full bg-accent/30" />
                ))}
              </div>

              {/* Corner accent block */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-accent to-accent-secondary rounded-tl-[2rem] shadow-accent-lg" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

