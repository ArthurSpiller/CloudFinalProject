import Link from 'next/link'
import Image from 'next/image'
import { games } from '../data/games'
import GameCard from '../components/GameCard'

export default function Home() {
  return (
    <div>
      <h1>Welcome to the Unity Game Hub</h1>
      <p>Choose a game below to learn more and play.</p>

      <section className="grid" style={{ marginTop: 20 }}>
        {games.map(g => (
          <GameCard key={g.slug} game={g} />
        ))}
      </section>
    </div>
  )
}
