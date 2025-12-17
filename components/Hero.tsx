"use client"
import { motion } from "framer-motion"
import { useMemo, useState } from "react"

const CONTRACT = "Ch87t1PM7vYeiHAz2pjbw646pNLSFSzGtfMQWeGNbonk"
const SOL_MINT = "So11111111111111111111111111111111111111112"
const BUY_URL = `https://raydium.io/swap/?inputMint=${SOL_MINT}&outputMint=${CONTRACT}`

export default function Hero() {
  const [copied, setCopied] = useState(false)

  const short = useMemo(
    () => `${CONTRACT.slice(0, 6)}…${CONTRACT.slice(-6)}`,
    []
  )

  async function copy() {
    try {
      await navigator.clipboard.writeText(CONTRACT)
      setCopied(true)
      setTimeout(() => setCopied(false), 1200)
    } catch {}
  }

  return (
    <section className="pt-16 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-2xl shadow-black/40 overflow-hidden transition-transform duration-500 ease-out hover:-translate-y-1"
        >
          {/* ghost background logo */}
          <motion.div
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
            initial={{ opacity: 1, scale: 1.02 }}
            animate={{
              opacity: [0.35, 1, 0.35],
              scale: [1.02, 1.0, 1.02],
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <img
              src="/ben-logo.png"
              alt=""
              className="w-[140%] max-w-none opacity-[0.08] blur-sm select-none"
            />
          </motion.div>

          <div className="relative p-8 md:p-12">
            {/* badges */}
            <div className="flex items-center justify-center gap-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1 bg-white/[0.03]">
                <span className="h-2 w-2 rounded-full bg-green-400" />
                Community Takeover
              </span>
              <span className="hidden sm:inline text-white/40">•</span>
              <span className="hidden sm:inline">Solana</span>
              <span className="hidden sm:inline text-white/40">•</span>
              <span className="hidden sm:inline">BEN / USD1</span>
            </div>

            {/* logo */}
            <div className="flex justify-center mt-8 mb-6">
              <div className="relative group cursor-pointer">
                <img
                  src="/ben-logo.png"
                  alt="Ben The Beagle Logo"
                  className="w-28 h-28 md:w-36 md:h-36 object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 -z-10 rounded-full blur-2xl opacity-50 bg-yellow-400/30 transition-all duration-500 group-hover:opacity-80 group-hover:blur-3xl" />
              </div>
            </div>

            {/* title */}
            <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-center">
              Ben The Beagle
            </h1>

            {/* subtitle */}
            <p className="mt-5 text-center text-lg md:text-xl text-white/75 max-w-2xl mx-auto leading-relaxed">
              A community-driven symbol born from a real story — built with
              discipline, design, and a calm narrative.
            </p>

            {/* buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={BUY_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-red-600 hover:bg-red-700 transition duration-300 font-medium hover:scale-[1.02]"
              >
                Buy $BEN
              </a>

              <a
                href="https://t.me/BenTheBeagleSol"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition duration-300 hover:scale-[1.02]"
              >
                Join Telegram
              </a>

              <a
                href="https://x.com/BenTheBeagleCTO"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-2xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition duration-300 hover:scale-[1.02] hover:border-white/30"
              >
                Follow on X
              </a>
            </div>

            {/* contract */}
            <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-3">
              <div className="w-full md:w-auto rounded-2xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-sm text-white/80 break-all">
                {CONTRACT}
              </div>
              <button
                onClick={copy}
                className="w-full md:w-auto px-4 py-3 rounded-2xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition duration-300 text-sm hover:scale-[1.02]"
              >
                {copied ? "Copied" : `Copy (${short})`}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
