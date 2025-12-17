"use client"

import { motion } from "framer-motion"

export default function Memories() {
  return (
    <section className="py-24 px-6" id="memories">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight">
          Ben’s Story in Moments
        </h2>

        <p className="mt-6 text-white/70 text-lg">
          Before he was seen. The healing. The home.
        </p>

        <div className="relative mt-20 flex flex-col md:flex-row items-center justify-center gap-16">
          <Polaroid
            src="/ben-1.jpg"
            caption="Before he was seen."
            rotate="-rotate-6"
            z="z-10"
          />

          <Polaroid
            src="/ben-2.jpg"
            caption="The healing."
            rotate="rotate-3"
            z="z-20"
          />

          <Polaroid
            src="/ben-3.jpg"
            caption="Home."
            rotate="-rotate-2"
            z="z-30"
          />
        </div>
      </div>
    </section>
  )
}

function Polaroid({
  src,
  caption,
  rotate,
  z,
}: {
  src: string
  caption: string
  rotate: string
  z: string
}) {
  return (
    <motion.div
      whileHover={{ rotate: 0, scale: 1.05 }}
      transition={{ type: "spring", stiffness: 120, damping: 14 }}
      className={`relative ${z} cursor-pointer`}
    >
      <div
        className={`
          ${rotate}
          w-[260px]
          bg-white
          p-4 pb-8
          rounded-2xl
          shadow-2xl
          transition-all
          duration-300
        `}
      >
        <div className="overflow-hidden rounded-xl">
          <img
            src={src}
            alt={caption}
            className="w-full h-[220px] object-cover"
          />
        </div>

        <div className="mt-4 text-center text-black/80 font-medium">
          {caption}
        </div>
      </div>
    </motion.div>
  )
}
