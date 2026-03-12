import React, { useState, useContext, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Search, Menu, X, Sparkles } from 'lucide-react';
import { WishlistContext } from '../App';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { wishlist } = useContext(WishlistContext);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">CraftConnect</span>
        </Link>

        <div className="navbar-links">
          <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Home</Link>
          <Link to="/explore" className={location.pathname === '/explore' ? 'active' : ''}>Explore</Link>
          <Link to="/search" className={location.pathname === '/search' ? 'active' : ''}>
            <Sparkles size={14} style={{ marginRight: 4 }} />AI Search
          </Link>
        </div>

        <div className="navbar-actions">
          <Link to="/search" className="nav-icon-btn" title="AI Search">
            <Search size={20} />
          </Link>
          <Link to="/wishlist" className="nav-icon-btn wishlist-btn" title="Wishlist">
            <Heart size={20} />
            {wishlist.length > 0 && <span className="wishlist-badge">{wishlist.length}</span>}
          </Link>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <Link to="/">Home</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/search">AI Search</Link>
          <Link to="/wishlist">Wishlist ({wishlist.length})</Link>
        </div>
      )}
    </nav>
  );
}
