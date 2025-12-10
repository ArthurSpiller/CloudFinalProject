'use client'

import { useRouter } from 'next/navigation'
import { games } from '../../../data/games'
import UnityEmbed from '../../../components/UnityEmbed'
import Image from 'next/image'

export default function GamePage({ params }) {
  const { slug } = params
  const game = games.find(g => g.slug === slug)

  if (!game) {
    return <div>Game not found</div>
  }

  // Unity build URL path inside public: /games/<slug>/index.html
  const unityIndex = `/games/${slug}/index.html`

  return (
    <div>
      <div className="game-header">
        <Image src={game.image} alt={game.title} width={220} height={120} style={{ borderRadius: 8 }} />
        <div className="game-info">
          <h2>{game.title}</h2>
          <p>{game.description}</p>
        </div>
      </div>

      <div className="card">
        <div className="card-body">
          <UnityEmbed src={unityIndex} />
        </div>
      </div>

    </div>
  )
}
