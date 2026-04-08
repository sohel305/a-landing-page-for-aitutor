'use client'

import { motion } from 'framer-motion'
import { SectionLabel } from '@/components/ui/section-label'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle2, XCircle } from 'lucide-react'

const fadeInUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
}

export function TheRealProblem() {
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-8"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse>THE REAL PROBLEM</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              You Don't Need More Content.{' '}
              <span className="gradient-text">You Need Better Understanding.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              The internet has more educational content than any human could consume in ten lifetimes.
            </p>
            <p>
              Khan Academy. YouTube. Coursera. Udemy. Brilliant. That random guy with a whiteboard who pronounces "integral" weird.
            </p>
            <p className="text-foreground font-semibold text-xl">
              You're not struggling because there's not enough out there. You're struggling because none of it was built for you.
            </p>
            <p>
              Generic explanations. One-size-fits-all pacing. Videos that assume you understood minute three when you got lost at minute one.
            </p>
            <p className="text-foreground font-semibold">
              More content isn't the answer. Better teaching is.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function TheDifference() {
  return (
    <section className="py-28 md:py-44 bg-muted/50">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse>THE DIFFERENCE</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              Teaching vs. <span className="gradient-text">Content</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <XCircle className="h-6 w-6 text-muted-foreground" />
                  <h3 className="font-semibold text-xl">Content</h3>
                </div>
                <p className="text-muted-foreground">
                  is a video you pause, rewind, pause again, then give up on.
                </p>
              </div>
            </Card>

            <Card className="p-8" elevated>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-6 w-6 text-accent" />
                  <h3 className="font-semibold text-xl">Teaching</h3>
                </div>
                <p className="text-muted-foreground">
                  is someone who notices you're confused and tries a different angle.
                </p>
              </div>
            </Card>

            <Card className="p-8">
              <div className="space-y-4">
                <h3 className="font-semibold text-xl">Content</h3>
                <p className="text-muted-foreground">moves at its own pace.</p>
              </div>
            </Card>

            <Card className="p-8" elevated>
              <div className="space-y-4">
                <h3 className="font-semibold text-xl">Teaching</h3>
                <p className="text-muted-foreground">moves at yours.</p>
              </div>
            </Card>

            <Card className="p-8">
              <div className="space-y-4">
                <h3 className="font-semibold text-xl">Content</h3>
                <p className="text-muted-foreground">doesn't know if you understood.</p>
              </div>
            </Card>

            <Card className="p-8" elevated>
              <div className="space-y-4">
                <h3 className="font-semibold text-xl">Teaching</h3>
                <p className="text-muted-foreground">
                  checks. And adjusts. And checks again.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="text-center text-xl font-semibold text-foreground"
          >
            teachr isn't content. It's teaching.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}

export function WhatActuallyChanges() {
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse>WHAT ACTUALLY CHANGES</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              When Learning Finally <span className="gradient-text">Works</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
          >
            <Card className="p-8">
              <CardContent className="p-0 space-y-4">
                <h3 className="font-semibold text-xl text-foreground">
                  You stop avoiding the subject.
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  That class you dread? The homework you leave until last? It's not because you're bad at it. It's because no one's taught you properly yet.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8" elevated>
              <CardContent className="p-0 space-y-4">
                <h3 className="font-semibold text-xl text-foreground">
                  You build real confidence.
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Not the fake kind where you hope the test questions are easy. The kind where you walk in knowing you've got this.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0 space-y-4">
                <h3 className="font-semibold text-xl text-foreground">
                  You save time.
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  No more watching 45-minute videos for 3 minutes of relevance. No more hunting through forums for someone who had your exact question. Just direct answers to what you actually need.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8" elevated>
              <CardContent className="p-0 space-y-4">
                <h3 className="font-semibold text-xl text-foreground">
                  You start to like it.
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  Controversial opinion: most subjects are interesting when you actually understand them. Math isn't boring. Bad teaching is boring.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Bring Your Problem',
      description: 'A concept. A homework question. A "why does this even exist" rant. All valid starting points.',
    },
    {
      number: '2',
      title: 'Learn Your Way',
      description: "Visual learner? We'll draw it out. Need real-world examples? Got those. Want the formal proof? Sure, weirdo, we have that too.",
    },
    {
      number: '3',
      title: "Move On When You're Ready",
      description: 'Not when the video ends. Not when the bell rings. When you actually get it.',
    },
  ]

  return (
    <section className="py-28 md:py-44 bg-foreground text-background dot-pattern relative">
      <div className="absolute inset-0 radial-glow opacity-50" />
      <div className="container mx-auto max-w-6xl px-4 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse className="border-accent-secondary/30 bg-accent-secondary/10">
              HOW IT WORKS
            </SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15]">
              Simple.{' '}
              <span className="bg-gradient-to-r from-accent-secondary to-accent bg-clip-text text-transparent">
                Like It Should Be.
              </span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {steps.map((step, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="relative"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent to-accent-secondary flex items-center justify-center text-2xl font-bold text-white shadow-accent-lg">
                      {step.number}
                    </div>
                    {index < steps.length - 1 && (
                      <div className="hidden md:block absolute top-20 left-8 w-0.5 h-full bg-accent/30" />
                    )}
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-semibold text-xl">{step.title}</h3>
                    <p className="text-background/80 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function CurrentlyTeaching() {
  const subjects = [
    'Arithmetic (no shame)',
    'Algebra',
    'Geometry',
    'Trigonometry',
    'Calculus',
    'Statistics',
    'Whatever hybrid monster your curriculum invented',
  ]

  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse>CURRENTLY TEACHING</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              Math.{' '}
              <span className="gradient-text">All of It.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto space-y-6"
          >
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjects.map((subject, index) => (
                <motion.li
                  key={index}
                  variants={fadeInUp}
                  className="flex items-center gap-3 text-lg text-muted-foreground"
                >
                  <div className="h-2 w-2 rounded-full bg-accent" />
                  {subject}
                </motion.li>
              ))}
            </ul>

            <motion.p
              variants={fadeInUp}
              className="text-center text-lg text-muted-foreground pt-8"
            >
              <span className="font-semibold text-foreground">Chemistry & Biology — Coming Soon</span>
              <br />
              We're building those out now. Want early access?{' '}
              <a href="#contact" className="text-accent hover:underline">
                Get on the list.
              </a>
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function TheHonestTruth() {
  return (
    <section className="py-28 md:py-44 bg-muted/50">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-8 max-w-3xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="space-y-4">
            <SectionLabel dotPulse>THE HONEST TRUTH</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              This Works If <span className="gradient-text">You Work</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="space-y-6 text-lg text-muted-foreground leading-relaxed"
          >
            <p>
              We're not selling magic. We're selling a better tool.
            </p>
            <p>
              You still have to show up. You still have to try. You still have to do the practice problems.
            </p>
            <p className="text-foreground font-semibold text-xl">
              But when you do? You'll actually understand them. Not just survive them.
            </p>
            <p className="text-foreground font-semibold">
              The difference between "I passed" and "I get it" is better teaching.
            </p>
            <p>That's what we're here for.</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function WhoGetsTheMost() {
  const points = [
    "You've told yourself you're \"just not a math person\"",
    "You've watched the same concept explained 10 different ways and still don't get it",
    "You're tired of feeling behind",
    "You learn differently and regular classes don't work for you",
    "You want to actually understand, not just pass",
  ]

  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse>WHO GETS THE MOST OUT OF THIS</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              Be Honest.{' '}
              <span className="gradient-text">Is This You?</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {points.map((point, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  className="flex items-start gap-3 p-4 rounded-lg bg-muted/50"
                >
                  <div className="h-2 w-2 rounded-full bg-accent mt-2 flex-shrink-0" />
                  <p className="text-muted-foreground leading-relaxed">{point}</p>
                </motion.div>
              ))}
            </div>

            <motion.p
              variants={fadeInUp}
              className="text-center text-xl font-semibold text-foreground pt-8"
            >
              If you nodded at any of those, we built this for you.
            </motion.p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function WhatWereNot() {
  const nots = [
    {
      title: "We're not a homework cheat code.",
      description: "If you want answers without understanding, go somewhere else. We're not interested.",
    },
    {
      title: "We're not replacing your teachers.",
      description: "Good teachers are irreplaceable. We're the support system for when they're not available.",
    },
    {
      title: "We're not a miracle.",
      description: "We're a tool. A really good one. But you still have to use it.",
    },
  ]

  return (
    <section className="py-28 md:py-44 bg-foreground text-background dot-pattern relative">
      <div className="absolute inset-0 radial-glow opacity-50" />
      <div className="container mx-auto max-w-6xl px-4 relative">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="space-y-12"
        >
          <motion.div variants={fadeInUp} className="text-center space-y-4">
            <SectionLabel dotPulse className="border-accent-secondary/30 bg-accent-secondary/10">
              WHAT WE'RE NOT
            </SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15]">
              Clarity Is <span className="bg-gradient-to-r from-accent-secondary to-accent bg-clip-text text-transparent">Kindness</span>
            </h2>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {nots.map((item, index) => (
              <Card key={index} className="p-8 bg-background/5 border-background/20">
                <CardContent className="p-0 space-y-4">
                  <h3 className="font-semibold text-xl">{item.title}</h3>
                  <p className="text-background/80 leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export function ThePitch() {
  return (
    <section className="py-28 md:py-44">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15, margin: '-60px' }}
          variants={stagger}
          className="max-w-3xl mx-auto text-center space-y-12"
        >
          <motion.div variants={fadeInUp} className="space-y-4">
            <SectionLabel dotPulse>THE PITCH</SectionLabel>
            <h2 className="font-display text-3xl md:text-[3.25rem] leading-[1.15] text-foreground">
              One Sentence.{' '}
              <span className="gradient-text">No Tricks.</span>
            </h2>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-muted-foreground leading-relaxed"
          >
            A personalized math tutor that's available 24/7, adapts to how you learn, and actually helps you understand.
          </motion.p>

          <motion.p
            variants={fadeInUp}
            className="text-lg text-foreground font-semibold"
          >
            That's it. That's the product.
          </motion.p>

          <motion.div variants={fadeInUp}>
            <Button size="lg" withArrow className="group">
              Start Learning Now
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

