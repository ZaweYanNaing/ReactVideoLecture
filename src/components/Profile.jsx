import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

function Profile() {
  const [user, setUser] = useState(null)
  const [msg, setMsg] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    let fetchProfile = async () => {
      try {
        let token = localStorage.getItem('token')
        let res = await axios.get('http://localhost/api/profile.php', {
          headers: { Authorization: `Bearer ${token}` },
        })
        if (res.data.success) {
          setUser(res.data.user)
        }
      } catch (err) {
        localStorage.removeItem('token')
        setMsg('Session expired. Please login again.')
        navigate('/')
      }
    }

    fetchProfile()
  }, [navigate])

  let handleLogout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="page-content">
      <h2>Profile</h2>

      {user && (
        <div className="profile-info">
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <button type="button" className="btn" onClick={handleLogout}>Logout</button>
        </div>
      )}

      {msg && <p className="error-message">{msg}</p>}
    </div>
  )
}

export default Profile
