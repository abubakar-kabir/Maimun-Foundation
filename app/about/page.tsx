import Head from "./Head"
import Vission from "./Vission"
import Story from "./Story"
import Founder from "./Founder"
import Team from "./Team"
import CTA from "./CTA"
export default function About() {
  return (
    <main className="min-h-screen bg-white">
      <Head/>
      <Vission/>
      <Story/>
      <Founder/>
      <Team/>
      <CTA/>
    </main>
  )
}