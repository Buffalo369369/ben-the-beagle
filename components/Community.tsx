"use client"

import { motion } from "framer-motion"

export default function Community() {
  return (
    <section id="community" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden"
        >
          {/* subtle glow */}
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full bg-red-500/10 blur-3xl" />
          </div>

          <div className="relative p-10 md:p-16 text-center">
            <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
              Join the Community
            </h2>

            <p className="mt-5 text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
              $BEN is not a hype machine.  
              It’s a shared story, protected and carried forward by people who
              understand its meaning.
            </p>

            <p className="mt-3 text-white/50 text-sm">
              No noise. No promises. Just presence.
            </p>

            {/* actions */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://t.me/BenTheBeagleSol"
                target="_blank"
                rel="noreferrer"
                className="
                  px-7 py-3 rounded-2xl
                  bg-red-600 hover:bg-red-700
                  transition duration-300
                  font-medium
                  hover:scale-[1.03]
                "
              >
                Join Telegram
              </a>

              <a
                href="https://x.com/BenTheBeagleCTO"
                target="_blank"
                rel="noreferrer"
                className="
                  px-7 py-3 rounded-2xl
                  border border-white/15
                  bg-white/[0.02]
                  hover:bg-white/10
                  transition duration-300
                  hover:scale-[1.03]
                "
              >
                Follow on X
              </a>
            </div>

            {/* footer note */}
            <p className="mt-10 text-xs text-white/40">
              Built on Solana. Led by community.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
