import { useState } from 'react'

function Register() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    conPassword: '',
  })
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setMessage('')
    setIsSuccess(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setIsSuccess(false)

    try {
      const response = await fetch('/api/register.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await response.json()

      if (data.success) {
        setIsSuccess(true)
        setMessage(data.message)
        setForm({ username: '', email: '', password: '', conPassword: '' })
      } else {
        setMessage(data.message)
      }
    } catch {
      setMessage('Unable to connect to server. Make sure Docker is running.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page-content">
      <h2>Register</h2>

      {isSuccess && <p className="success-message">{message}</p>}

      {!isSuccess && (
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">User Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="conPassword">Confirm Password</label>
            <input
              type="password"
              id="conPassword"
              name="conPassword"
              value={form.conPassword}
              onChange={handleChange}
              required
            />
          </div>

          {message && <p className="error-message">{message}</p>}

          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
      )}
    </div>
  )
}

export default Register
