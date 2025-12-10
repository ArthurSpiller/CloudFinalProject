import './globals.css'
import Navbar from '../components/Navbar'

export const metadata = {
  title: 'Unity Game Hub',
  description: 'Play multiple Unity WebGL games from one place.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="container">{children}</main>
      </body>
    </html>
  )
}
