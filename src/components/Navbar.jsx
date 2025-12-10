import Link from 'next/link'

export default function Navbar(){
  return (
    <header className="navbar">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div className="brand"><Link href="/">Unity Game Hub</Link></div>
        <nav>
          <Link href="/">Home</Link>
        </nav>
      </div>
    </header>
  )
}
