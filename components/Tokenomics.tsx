const CONTRACT = "Ch87t1PM7vYeiHAz2pjbw646pNLSFSzGtfMQWeGNbonk"

// Dexscreener pair: BEN / USD1 (Solana)
const DEXSCREENER_PAIR = "b8q6o1dkyxaupbkm5e2jrmktvvqanmt8hlc5r4c4t95u"
const DEXSCREENER_URL = `https://dexscreener.com/solana/${DEXSCREENER_PAIR}`

export default function Tokenomics() {
  return (
    <section className="py-20 px-6" id="buy">
      <div className="max-w-7xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 md:p-12">
        <div className="flex flex-col gap-12">

          {/* Header */}
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl font-semibold">
              Token Details
            </h2>
            <p className="mt-4 text-white/70 text-lg">
              Live market data powered by Dexscreener.
            </p>
          </div>

          {/* Content */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* Left — metrics */}
            <div className="space-y-6">
              <Metric label="Network" value="Solana" />
              <Metric label="Ticker" value="BEN" />
              <Metric label="Pair" value="BEN / USD1" />
              <Metric label="Tax" value="0%" />

              <div className="rounded-2xl border border-white/10 bg-black/20 p-4">
                <div className="text-xs text-white/50">Contract</div>
                <div className="mt-1 font-mono text-sm text-white/80 break-all">
                  {CONTRACT}
                </div>
              </div>
            </div>

            {/* Right — Dexscreener chart + button */}
            <div className="space-y-4">
              <div className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                <div className="aspect-[16/10] w-full">
                  <iframe
                    src={`https://dexscreener.com/solana/${DEXSCREENER_PAIR}?embed=1&theme=dark&trades=0&info=0`}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Open on Dexscreener button */}
              <a
                href={DEXSCREENER_URL}
                target="_blank"
                rel="noreferrer"
                className="
                  inline-flex items-center justify-center gap-2
                  w-full
                  px-5 py-3
                  rounded-2xl
                  border border-white/15
                  bg-white/[0.02]
                  hover:bg-white/10
                  transition
                  text-sm
                  font-medium
                "
              >
                Open on Dexscreener
                <span className="opacity-70">↗</span>
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="text-sm text-white/55">{label}</div>
      <div className="mt-1 text-xl text-white/90">{value}</div>
    </div>
  )
}
