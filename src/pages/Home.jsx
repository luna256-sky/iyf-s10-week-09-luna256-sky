import { Link } from 'react-router-dom'
import { Card, Button } from '../components/shared'

export default function Home() {
  return (
    <div>
      <div style={{ textAlign: 'center', padding: '3rem 0 2rem' }}>
        <h1 style={{ fontSize: 42, marginBottom: '1rem' }}>Welcome to CommunityHub 👋</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: 18, marginBottom: '2rem' }}>
          A place to read, share, and connect.
        </p>
        <Link to="/posts">
          <Button size="large">Browse Posts</Button>
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
        <Card title="📝 Posts">
          Read the latest posts from our community members.
        </Card>
        <Card title="🌐 Real Data">
          Powered by JSONPlaceholder API with live data fetching.
        </Card>
        <Card title="⚡ Fast">
          Built with React, React Router, and custom hooks.
        </Card>
      </div>
    </div>
  )
}
