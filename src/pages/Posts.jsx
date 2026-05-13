import { Link } from 'react-router-dom'
import { useFetch } from '../hooks'
import { LoadingSpinner, ErrorMessage, Card } from '../components/shared'

export default function Posts() {
  const { data: posts, loading, error, refetch } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  )

  if (loading) return <LoadingSpinner text="Loading posts..." />
  if (error) return <ErrorMessage message={error} onRetry={refetch} />

  return (
    <div>
      <h1 style={{ marginBottom: '1.5rem' }}>Posts</h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {posts.slice(0, 10).map(post => (
          <Link to={`/posts/${post.id}`} key={post.id} style={{ display: 'block' }}>
            <Card style={{ transition: 'box-shadow 0.15s', cursor: 'pointer' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: 6, textTransform: 'capitalize', fontSize: 16 }}>
                    {post.title}
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: 14 }}>
                    {post.body.slice(0, 90)}...
                  </p>
                </div>
                <span style={{ color: 'var(--accent)', marginLeft: '1rem', fontSize: 20 }}>→</span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
