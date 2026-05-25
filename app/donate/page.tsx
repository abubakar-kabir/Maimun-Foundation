import DonateHero from "./DonateHero"
import DonateNow from "./DonateNow"
export default function Donate() {
  return (
    <main className="min-h-screen bg-white">
      <DonateHero/>
      <DonateNow/>
    </main>
  )
}