import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.scss';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar__container">
                <Link to="/" className="navbar__logo">
                    CipherSQL
                </Link>
                <div className="navbar__links">
                    <Link to="/" className="navbar__link">Assignments</Link>
                    {/* <Link to="/login" className="navbar__link">Login</Link> */}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
