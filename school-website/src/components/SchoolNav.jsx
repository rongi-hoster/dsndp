import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { navLinks, school } from '../data/schoolData'
import schoolLogo from '../assets/Log.jpg'

function SchoolNav() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <header className="school-nav">
      <div className="container school-nav-inner">
        <NavLink to="/" className="school-brand">
          <img
            src={schoolLogo}
            alt={school.fullName}
            className="school-logo"
            width="48"
            height="48"
          />
          <span className="school-brand-text">
            <strong>{school.fullName}</strong>
            <small>{school.name}</small>
          </span>
        </NavLink>

        <nav aria-label="Main">
          <ul className="school-menu">
            {navLinks.map((link) => (
              <li key={link.to}>
                {link.to === '/login' && isAuthenticated ? (
                  <button type="button" className="school-link nav-logout" onClick={handleLogout}>
                    Log out
                  </button>
                ) : (
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      isActive ? 'school-link is-active' : 'school-link'
                    }
                    end={link.to === '/'}
                  >
                    {link.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default SchoolNav
