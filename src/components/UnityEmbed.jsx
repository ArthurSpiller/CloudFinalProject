'use client'

import { useEffect, useRef, useState } from 'react'

export default function UnityEmbed({ src }){
  const iframeRef = useRef(null)
  const [loading, setLoading] = useState(true)

  useEffect(()=>{
    const iframe = iframeRef.current
    if(!iframe) return

    const onLoad = () => setLoading(false)
    iframe.addEventListener('load', onLoad)

    return ()=> iframe.removeEventListener('load', onLoad)
  }, [])

  return (
    <div>
      {loading && <p>Loading Unity content — if it never loads, check that your build is in <code>/public/games/&lt;slug&gt;/</code> and contains index.html.</p>}
      <iframe
        ref={iframeRef}
        className="unity-frame"
        src={src}
        title="Unity Game"
        allow="autoplay; fullscreen;"
      />
    </div>
  )
}
