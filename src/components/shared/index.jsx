// Task 17.4 - Loading spinner
export function LoadingSpinner({ text = 'Loading...' }) {
  return (
    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
      <div style={{
        width: 36, height: 36, border: '3px solid var(--border)',
        borderTopColor: 'var(--accent)', borderRadius: '50%',
        animation: 'spin 0.8s linear infinite', margin: '0 auto 12px'
      }} />
      <p>{text}</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

// Task 17.4 - Error message
export function ErrorMessage({ message, onRetry }) {
  return (
    <div style={{
      background: '#fef2f2', border: '1px solid #fecaca',
      borderRadius: 'var(--radius)', padding: '1.5rem',
      textAlign: 'center', color: 'var(--danger)'
    }}>
      <p style={{ marginBottom: onRetry ? '1rem' : 0 }}>⚠️ {message}</p>
      {onRetry && (
        <button onClick={onRetry} style={{
          background: 'var(--danger)', color: '#fff', border: 'none',
          padding: '6px 16px', borderRadius: 6, fontSize: 14
        }}>Try Again</button>
      )}
    </div>
  )
}

// Task 18.3 - Button component
export function Button({ children, variant = 'primary', size = 'medium', loading, disabled, fullWidth, onClick, type = 'button' }) {
  const sizes = { small: '6px 12px', medium: '9px 18px', large: '12px 24px' }
  const variants = {
    primary: { background: 'var(--accent)', color: '#fff' },
    secondary: { background: '#e5e7eb', color: '#374151' },
    outline: { background: 'transparent', color: 'var(--accent)', border: '2px solid var(--accent)' },
    danger: { background: 'var(--danger)', color: '#fff' },
    ghost: { background: 'transparent', color: 'var(--text-muted)' },
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={{
        padding: sizes[size], borderRadius: 8, border: 'none',
        fontWeight: 600, fontSize: size === 'small' ? 13 : size === 'large' ? 17 : 15,
        width: fullWidth ? '100%' : 'auto', transition: 'opacity 0.15s',
        opacity: (disabled || loading) ? 0.5 : 1,
        cursor: (disabled || loading) ? 'not-allowed' : 'pointer',
        ...variants[variant]
      }}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}

// Task 18.3 - Input component
export function Input({ label, error, name, required, ...props }) {
  return (
    <div style={{ marginBottom: '1rem' }}>
      {label && (
        <label htmlFor={name} style={{ display: 'block', fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
          {label}{required && <span style={{ color: 'var(--danger)' }}> *</span>}
        </label>
      )}
      <input
        id={name} name={name}
        style={{
          width: '100%', padding: '9px 12px', border: `1px solid ${error ? 'var(--danger)' : 'var(--border)'}`,
          borderRadius: 8, fontSize: 15, outline: 'none', fontFamily: 'inherit',
          background: '#fff', transition: 'border 0.15s'
        }}
        {...props}
      />
      {error && <p style={{ color: 'var(--danger)', fontSize: 13, marginTop: 4 }}>{error}</p>}
    </div>
  )
}

// Task 18.3 - Card component
export function Card({ title, children, style }) {
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 'var(--radius)',
      boxShadow: 'var(--shadow)', padding: '1.5rem',
      border: '1px solid var(--border)', ...style
    }}>
      {title && <h3 style={{ marginBottom: '1rem', fontSize: 18 }}>{title}</h3>}
      {children}
    </div>
  )
}
