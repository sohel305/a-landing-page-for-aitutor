'use client'

import { motion } from 'framer-motion'

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-display text-2xl text-foreground">teachr.live</h3>
            <p className="text-muted-foreground">Finally, teaching that teaches.</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-muted-foreground">
              Questions?{' '}
              <a
                href="mailto:contact@teachr.live"
                className="text-accent hover:underline"
              >
                contact@teachr.live
              </a>
            </p>
          </div>
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center text-sm text-muted-foreground mt-8 italic"
        >
          Because understanding beats memorizing. Every time.
        </motion.p>
      </div>
    </footer>
  )
}

