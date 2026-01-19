import React, { useContext, useState } from 'react';
import './Navbar.css';
import logo from '../Assets/logo.png';
import cart_icon from '../Assets/cart_icon.png';
import { Link } from 'react-router-dom';
import { ShopContext } from '../../Context/ShopContext';

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const { getTotalCartItems } = useContext(ShopContext);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    return (
        <div className="navbar">
            <div className="nav-logo">
                <img src={logo} alt="logo" />
                <p>HAPPyPIE</p>
            </div>
            <div className="hamburger" onClick={toggleMenu}>
                <div></div>
                <div></div>
                <div></div>
            </div>
            <ul className={`nav-menu ${menuOpen ? 'show' : ''}`}>
                <li onClick={() => setMenuOpen(false)}>
                    <Link style={{ textDecoration: 'none' }} to="/">Shop</Link>
                </li>
                <li onClick={() => setMenuOpen(false)}>
                    <Link style={{ textDecoration: 'none' }} to="/mens">Men</Link>
                </li>
                <li onClick={() => setMenuOpen(false)}>
                    <Link style={{ textDecoration: 'none' }} to="/womens">Women</Link>
                </li>
                <li onClick={() => setMenuOpen(false)}>
                    <Link style={{ textDecoration: 'none' }} to="/kids">Kids</Link>
                </li>
            </ul>
            <div className="nav-logo-cart">
                <Link to="/login"><button>Login</button></Link>
                <Link to="/cart">
                    <img src={cart_icon} alt="Cart" />
                </Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div>
            </div>
        </div>
    );
};

export default Navbar;
