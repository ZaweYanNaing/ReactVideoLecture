import { Link, useLocation } from 'react-router-dom'
import './navbar.css'

function Navbar() {
  const location = useLocation()

  const linkClass = (path) => (location.pathname === path ? 'active' : '')

  return (
    <nav className="mynav">
      <h1>My Website</h1>
      <Link to="/" className={linkClass('/')}>Login</Link>
      <Link to="/register" className={linkClass('/register')}>Register</Link>
      <Link to="/profile" className={linkClass('/profile')}>Profile</Link>
    </nav>
  )
}

export default Navbar
