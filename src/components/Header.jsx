import logo from '../assets/logo.svg'
import '../styles/Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <img src={logo} alt="Movie Explorer Logo" className="logo" />
        <h1 className="site-name">Movie Explorer</h1>
      </div>
      <nav className="nav">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">Movies</a>
        <a href="#" className="nav-link">Favorites</a>
        <a href="#" className="nav-link">About</a>
      </nav>
    </header>
  )
}

export default Header
