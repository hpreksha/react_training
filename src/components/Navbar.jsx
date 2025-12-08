import { Link } from 'react-router-dom'
import '../styles/Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/filter-and-map" className="nav-link">
              Filter And Map
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/event-handlers" className="nav-link">
              Event Handlers
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/props" className="nav-link">
              Props
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/states" className="nav-link">
              States
            </Link>
          </li>
          <li className='nav-item'>
            <Link to="/react-lifecycle-methods" className="nav-link">
                React Lifecycle Methods
            </Link>
          </li>
          <li className='nav-item'>
            <Link to="/hooks" className="nav-link">
                Hooks
            </Link>
          </li>
          <li className='nav-item'>
            <Link to="/lazy-loading" className="nav-link">
                Lazy Loading
            </Link>
          </li>
          <li className='nav-item'>
            <Link to="/tanstack-query" className="nav-link">
                TanStack Query
            </Link>
          </li>
          <li className='nav-item'>
            <Link to="/redux" className="nav-link">
                Redux
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
