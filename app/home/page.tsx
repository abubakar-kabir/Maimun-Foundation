import Hero from "./Hero"
import Mission from "./Mission"
import Results from "./Results"
import Ourteam from "./Ourteam"
import Appeal from "./Appeal"
export default function Home() {
  return (
    <main className=" min-h-screen bg-mhf-white">
      <Hero/>
      <Mission/>
      <Results/>
      <Ourteam/>
      <Appeal/>
    </main>
  )
}