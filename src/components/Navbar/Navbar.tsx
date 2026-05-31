import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <header className="navbar">
      <h2 className="logo">Sulaiman</h2>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>

        <NavLink to="/education">Education</NavLink>

        <NavLink to="/future-plans">Future Plans</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
