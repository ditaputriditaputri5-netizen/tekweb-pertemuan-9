import { NavLink } from 'react-router-dom';

function Navbar() {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? '#ffffff' : '#dbeafe',
    backgroundColor: isActive ? '#2563eb' : 'transparent',
  });

  return (
    <nav className="navbar">
      <NavLink to="/" end className="brand">RuangBaca</NavLink>
      <div className="nav-links">
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/books" style={linkStyle}>Buku</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
