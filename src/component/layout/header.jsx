import './header.css';
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <div className="header-container">

      {/* LEFT MENU */}
      <ul className='menu-left'>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/book">Book</NavLink></li>
        <li><NavLink to="/profile">Profile</NavLink></li>
        <li><NavLink to="/user">User</NavLink></li>
      </ul>

      {/* RIGHT MENU */}
      <ul className='menu-right'>
        <li><NavLink to="/login">Login</NavLink></li>
        <li><NavLink to="/register">Register</NavLink></li>
      </ul>

    </div>
  );
};

export default Header;