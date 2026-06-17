import { useState } from 'react'
import axios from 'axios'

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    conPassword: '',
  })
  const [msg, setMsg] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setMsg('')
    setIsSuccess(false)
  }

  let handleSubmit = async (e) => {
    e.preventDefault()
    try {
      let res = await axios.post('http://localhost/api/register.php', formData)
      if (res.data.success) {
        setIsSuccess(true)
        setMsg(res.data.message)
        setFormData({ username: '', email: '', password: '', conPassword: '' })
      } else {
        setMsg(res.data.message)
      }
    } catch (err) {
      setMsg('server error!')
    }
  }

  return (
    <div className="page-content">
      <h2>Register</h2>

      {isSuccess && <p className="success-message">{msg}</p>}

      {!isSuccess && (
        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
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
              value={formData.email}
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
              value={formData.password}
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
              value={formData.conPassword}
              onChange={handleChange}
              required
            />
          </div>

          {msg && <p className="error-message">{msg}</p>}

          <button type="submit" className="btn">Register</button>
        </form>
      )}
    </div>
  )
}

export default Register
