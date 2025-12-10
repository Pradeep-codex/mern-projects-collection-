import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
    const location = useLocation();

    return (
        <nav className="navbar glass">
            <div className="container navbar-content">
                {/* Logo */}
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🍳</span>
                    <span className="logo-text">ChefAI</span>
                </Link>

                {/* Navigation Links */}
                <div className="navbar-links">
                    <Link
                        to="/"
                        className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">🏠</span>
                        Home
                    </Link>
                    <Link
                        to="/search"
                        className={`nav-link ${location.pathname === '/search' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">🔍</span>
                        Search
                    </Link>
                    <Link
                        to="/favorites"
                        className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
                    >
                        <span className="nav-icon">❤️</span>
                        Favorites
                    </Link>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
