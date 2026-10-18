import { Competitions } from "./components/Competitions"
import { Education } from "./components/Education"
import { Founder } from "./components/Founder"
import { Hero } from "./components/Hero"
import { Links } from "./components/Links"
import { Publications } from "./components/Publications"
import { Roblox } from "./components/Roblox"
import { Status } from "./components/Status"

function App() {
  return (
    <main>
      <Hero />
      <div className="mx-auto flex max-w-[760px] flex-col px-6 pb-20">
        <Status />
        <Roblox />
        <Founder />
        <Competitions />
        <Education />
        <Publications />
        <Links />
      </div>
      <footer className="border-t border-line py-6 text-center text-sm text-ink-dim">
        designed &amp; built by Samson Oloruntola
      </footer>
    </main>
  )
}

export default App
