import Link from 'next/link'
import Image from 'next/image'

export default function GameCard({ game }){
  return (
    <article className="card">
      <Image src={game.image} alt={game.title} width={800} height={400} />
      <div className="card-body">
        <h3>{game.title}</h3>
        <p>{game.short}</p>
        <div style={{ marginTop: 8 }}>
          <Link className="btn" href={`/game/${game.slug}`}>Play / Details</Link>
        </div>
      </div>
    </article>
  )
}
