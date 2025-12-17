export default function Narrative() {
  return (
    <section className="py-14 px-6" id="usd1">
      <div className="max-w-6xl mx-auto rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 md:p-12">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 text-xs tracking-widest uppercase text-white/55">
            <span className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.02]">
              Narrative
            </span>
            <span className="text-white/30">•</span>
            <span>Pair</span>
          </div>

          <h2 className="mt-6 text-3xl md:text-4xl font-semibold">
            Why USD1
          </h2>

          <p className="mt-6 text-white/75 text-lg leading-relaxed">
            Some choices are technical. Others are symbolic.
            <br />
            We keep it simple — and intentional.
          </p>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
            <Card icon="🧭" title="Clarity">
              A stable quote asset keeps the pair easy to read and easy to talk
              about.
            </Card>

            <Card icon="🧩" title="Alignment">
              BEN is story-first. The pair choice supports a clean narrative and
              consistent positioning.
            </Card>

            <Card icon="🛡️" title="Discipline">
              Less noise, more structure. We aim for calm execution, not chaos.
            </Card>
          </div>

          <div className="mt-10 rounded-2xl border border-white/10 bg-black/20 p-6 md:p-7">
            <p className="text-white/75 leading-relaxed">
              The goal isn’t to overexplain — it’s to stay coherent.
              <br />
              BEN moves forward with a steady tone and a strong community.
            </p>

            <p className="mt-4 text-sm text-white/50 italic">
              Those who know, know.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function Card({
  icon,
  title,
  children,
}: {
  icon: string
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="flex items-center gap-3">
        <div className="text-2xl opacity-80">{icon}</div>
        <div className="text-sm text-white/60">{title}</div>
      </div>
      <div className="mt-3 text-white/80 leading-relaxed">
        {children}
      </div>
    </div>
  )
}
