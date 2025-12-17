import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import Story from "../components/Story"
import Memories from "../components/Memories"
import Narrative from "../components/Narrative"
import Tokenomics from "../components/Tokenomics"
import Roadmap from "../components/Roadmap"
import Community from "../components/Community"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <main className="bg-[#0b0f1a] text-white pt-24">
      <Navbar />
      <Hero />
      <Story />
      <Memories />
      <Narrative />
      <Tokenomics />
      <Roadmap />
      <Community />
      <Footer />
    </main>
  )
}
