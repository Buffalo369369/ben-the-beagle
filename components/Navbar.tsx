"use client"
import { useMemo, useState } from "react"

const CONTRACT = "Ch87t1PM7vYeiHAz2pjbw646pNLSFSzGtfMQWeGNbonk"
const SOL_MINT = "So11111111111111111111111111111111111111112"
const BUY_URL = `https://raydium.io/swap/?inputMint=${SOL_MINT}&outputMint=${CONTRACT}`

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = useMemo(
    () => [
      { label: "Story", href: "#story" },
      { label: "Memories", href: "#memories" },
      { label: "Token", href: "#buy" },
      { label: "Roadmap", href: "#roadmap" },
      { label: "Community", href: "#community" },
    ],
    []
  )

  function go(href: string) {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <div className="sticky top-0 z-50 px-4 pt-4">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-xl shadow-black/30">
          <div className="flex items-center justify-between gap-4 px-4 py-3">
            {/* Brand */}
            <div className="flex items-center gap-3">
              <img
                src="/ben-logo.png"
                alt="Ben Logo"
                className="w-9 h-9 object-contain"
              />
              <div className="leading-tight">
                <div className="text-white/90 font-semibold">Ben The Beagle</div>
                <div className="text-xs text-white/55">CTO • Solana</div>
              </div>
            </div>

            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-2">
              {links.map((l) => (
                <button
                  key={l.href}
                  onClick={() => go(l.href)}
                  className="px-3 py-2 rounded-xl text-sm text-white/70 hover:text-white hover:bg-white/10 transition"
                >
                  {l.label}
                </button>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <a
                href={BUY_URL}
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 transition font-medium"
              >
                Buy
              </a>
              <a
                href="https://t.me/BenTheBeagleSol"
                target="_blank"
                rel="noreferrer"
                className="hidden sm:inline-flex px-4 py-2 rounded-xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition"
              >
                Telegram
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setOpen((v) => !v)}
                className="md:hidden px-3 py-2 rounded-xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition text-sm"
              >
                {open ? "Close" : "Menu"}
              </button>
            </div>
          </div>

          {/* Mobile dropdown */}
          {open && (
            <div className="md:hidden border-t border-white/10 px-3 py-3">
              <div className="flex flex-col gap-1">
                {links.map((l) => (
                  <button
                    key={l.href}
                    onClick={() => go(l.href)}
                    className="text-left px-3 py-2 rounded-xl text-sm text-white/75 hover:text-white hover:bg-white/10 transition"
                  >
                    {l.label}
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <a
                  href={BUY_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-center px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 transition font-medium"
                >
                  Buy
                </a>
                <a
                  href="https://t.me/BenTheBeagleSol"
                  target="_blank"
                  rel="noreferrer"
                  className="text-center px-4 py-2 rounded-xl border border-white/15 bg-white/[0.02] hover:bg-white/10 transition"
                >
                  Telegram
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
