import { CheckCircle, Clock, ArrowRight } from "lucide-react"

export default function Roadmap() {
  return (
    <section className="py-24 px-6" id="roadmap">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
            Roadmap
          </h2>
          <p className="mt-6 text-white/70 text-lg">
            No exaggerated promises. Just a clear direction and steady execution.
          </p>
        </div>

        {/* Timeline */}
        <div className="mt-20 relative">
          {/* vertical line */}
          <div className="absolute left-1/2 top-0 h-full w-px bg-white/10 hidden md:block" />

          <div className="space-y-20">
            {/* Phase 1 */}
            <Phase
              side="left"
              status="done"
              title="Foundation"
              tag="Phase 01"
              items={[
                "Community takeover completed",
                "Website & brand direction",
                "Token live with BEN / USD1 pair",
                "Social channels aligned",
              ]}
            />

            {/* Phase 2 */}
            <Phase
              side="right"
              status="active"
              title="Visibility"
              tag="Phase 02"
              items={[
                "DEX analytics & tracking",
                "Narrative-driven content",
                "Community growth initiatives",
                "Selective outreach & partnerships",
              ]}
            />

            {/* Phase 3 */}
            <Phase
              side="left"
              status="upcoming"
              title="Expansion"
              tag="Phase 03"
              items={[
                "Listings & aggregators",
                "Media & storytelling push",
                "Brand collaborations",
                "Long-term positioning",
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function Phase({
  side,
  status,
  title,
  tag,
  items,
}: {
  side: "left" | "right"
  status: "done" | "active" | "upcoming"
  title: string
  tag: string
  items: string[]
}) {
  const isLeft = side === "left"

  const statusIcon =
    status === "done" ? (
      <CheckCircle className="w-5 h-5 text-green-400" />
    ) : status === "active" ? (
      <Clock className="w-5 h-5 text-yellow-400" />
    ) : (
      <ArrowRight className="w-5 h-5 text-white/50" />
    )

  const statusLabel =
    status === "done"
      ? "Completed"
      : status === "active"
      ? "In progress"
      : "Planned"

  return (
    <div
      className={`relative flex flex-col md:flex-row ${
        isLeft ? "md:justify-start" : "md:justify-end"
      }`}
    >
      {/* connector dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-[#0b0f1a]">
        {statusIcon}
      </div>

      {/* card */}
      <div
        className={`
          w-full md:w-[45%]
          rounded-3xl
          border border-white/10
          bg-white/[0.03]
          backdrop-blur-xl
          p-6
          shadow-xl shadow-black/30
          transition
          hover:-translate-y-1
        `}
      >
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-widest text-white/50">
            {tag}
          </span>
          <span className="text-xs text-white/50">{statusLabel}</span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold">{title}</h3>

        <ul className="mt-4 space-y-3 text-white/75">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/40" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
