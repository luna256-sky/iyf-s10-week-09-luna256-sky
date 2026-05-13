import { useForm } from '../hooks'
import { Card, Input, Button } from '../components/shared'
import { useState } from 'react'

const validate = (values) => {
  const errors = {}
  if (!values.name) errors.name = 'Name is required'
  if (!values.email.includes('@')) errors.email = 'Enter a valid email'
  if (!values.message) errors.message = 'Message is required'
  return errors
}

export default function About() {
  const [submitted, setSubmitted] = useState(false)
  const { values, errors, touched, handleChange, handleBlur, reset } =
    useForm({ name: '', email: '', message: '' }, validate)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <div>
      <h1 style={{ marginBottom: '0.5rem' }}>About CommunityHub</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
        A demo project for Lessons 17 & 18 — effects, routing, custom hooks, and more.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        <Card title="What's inside?">
          <ul style={{ color: 'var(--text-muted)', lineHeight: 2, paddingLeft: '1rem', fontSize: 14 }}>
            <li>useEffect & data fetching</li>
            <li>React Router with dynamic routes</li>
            <li>Custom hooks (useFetch, useLocalStorage, useForm)</li>
            <li>Loading & error states</li>
            <li>Reusable component library</li>
            <li>Theme toggle (localStorage)</li>
          </ul>
        </Card>

        <Card title="Contact Us">
          {submitted && (
            <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 8, padding: '10px 14px', marginBottom: '1rem', color: '#166534', fontSize: 14 }}>
              ✅ Message sent!
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <Input
              label="Name" name="name" placeholder="Your name"
              value={values.name} onChange={handleChange} onBlur={handleBlur}
              error={touched.name && errors.name} required
            />
            <Input
              label="Email" name="email" type="email" placeholder="you@example.com"
              value={values.email} onChange={handleChange} onBlur={handleBlur}
              error={touched.email && errors.email} required
            />
            <Input
              label="Message" name="message" placeholder="Say hello..."
              value={values.message} onChange={handleChange} onBlur={handleBlur}
              error={touched.message && errors.message} required
            />
            <Button type="submit" fullWidth>Send Message</Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
