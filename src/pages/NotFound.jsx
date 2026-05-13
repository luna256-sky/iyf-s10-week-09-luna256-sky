import { Link } from 'react-router-dom'
import { Button } from '../components/shared'

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <div style={{ fontSize: 80, marginBottom: '1rem' }}>🫤</div>
      <h1 style={{ fontSize: 48, marginBottom: '0.5rem' }}>404</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: 18 }}>
        Page not found
      </p>
      <Link to="/">
        <Button>Go Home</Button>
      </Link>
    </div>
  )
}
