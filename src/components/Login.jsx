import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Login() {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    setMsg('')
  }

  let handleSubmit = async (e) => {
    e.preventDefault()
    try {
      let res = await axios.post('http://localhost/api/login.php', formData)
      if (res.data.success) {
        localStorage.setItem('token', res.data.token)
        navigate('/profile')
      } else {
        setMsg(res.data.message)
      }
    } catch (err) {
      setMsg('server error!')
    }
  }

  return (
    <div className="page-content">
      <h2>Login</h2>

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

        {msg && <p className="error-message">{msg}</p>}

        <button type="submit" className="btn">Login</button>
      </form>
    </div>
  )
}

export default Login
