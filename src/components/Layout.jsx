import { Outlet, NavLink } from 'react-router-dom'
import { useLocalStorage } from '../hooks'

export default function Layout() {
  const [theme, setTheme] = useLocalStorage('theme', 'light')

  // Apply theme to body (Task 17.1 - useEffect pattern)
  // (done via useLocalStorage hook which syncs to localStorage)

  const navStyle = {
    background: theme === 'dark' ? '#1e1e2e' : '#fff',
    borderBottom: '1px solid var(--border)',
    padding: '0 2rem',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    height: 60, position: 'sticky', top: 0, zIndex: 100,
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
  }

  const linkStyle = ({ isActive }) => ({
    padding: '6px 14px', borderRadius: 8, fontWeight: 500, fontSize: 15,
    color: isActive ? 'var(--accent)' : theme === 'dark' ? '#aaa' : 'var(--text-muted)',
    background: isActive ? '#eff6ff' : 'transparent',
    transition: 'all 0.15s'
  })

  return (
    <div style={{ background: theme === 'dark' ? '#111' : 'var(--bg)', minHeight: '100vh', color: theme === 'dark' ? '#eee' : 'var(--text)' }}>
      <nav style={navStyle}>
        <span style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: 20, color: 'var(--accent)' }}>
          🏘 CommunityHub
        </span>
        <div style={{ display: 'flex', gap: 4 }}>
          <NavLink to="/" end style={linkStyle}>Home</NavLink>
          <NavLink to="/posts" style={linkStyle}>Posts</NavLink>
          <NavLink to="/about" style={linkStyle}>About</NavLink>
        </div>
        <button
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          style={{ background: 'none', border: '1px solid var(--border)', borderRadius: 8, padding: '6px 12px', fontSize: 14 }}
        >
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </nav>

      <main style={{ maxWidth: 800, margin: '0 auto', padding: '2rem 1rem' }}>
        <Outlet />
      </main>

      <footer style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: 14, borderTop: '1px solid var(--border)' }}>
        © 2026 CommunityHub
      </footer>
    </div>
  )
}
