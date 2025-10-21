import { Link } from "react-router-dom"
import "./NavBar.css"

const Navbar = () => {
  return (
    <nav className="navbar">
      <ul>
        <li><Link to="/">Inicio</Link></li>
        <li><Link to="/moda">Moda</Link></li>
      </ul>
    </nav>
  )
}

export default Navbar
