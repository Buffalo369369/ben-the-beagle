export default function Footer() {
  return (
    <footer className="mt-24 pb-10 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/50">
          
          {/* left */}
          <div className="text-center md:text-left">
            <div className="font-medium text-white/70">
              Ben The Beagle
            </div>
            <div className="mt-1 text-xs">
              Community-driven. Built on Solana.
            </div>
          </div>

          {/* center */}
          <div className="text-xs italic text-white/40">
            Those who know, know.
          </div>

          {/* right */}
          <div className="flex items-center gap-5">
            <a
              href="https://x.com/BenTheBeagleCTO"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              X
            </a>
            <a
              href="https://t.me/BenTheBeagleSol"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Telegram
            </a>
            <a
              href="https://dexscreener.com/solana/b8q6o1dkyxaupbkm5e2jrmktvvqanmt8hlc5r4c4t95u"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition"
            >
              Dexscreener
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
