import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Explorer from './pages/Explorer';
import ArtisanProfile from './pages/ArtisanProfile';
import ArtworkDetail from './pages/ArtworkDetail';
import AISearch from './pages/AISearch';
import Wishlist from './pages/Wishlist';
import './App.css';

export const WishlistContext = React.createContext();

export default function App() {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (artwork) => {
    setWishlist(prev =>
      prev.find(i => i.id === artwork.id)
        ? prev.filter(i => i.id !== artwork.id)
        : [...prev, artwork]
    );
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      <Router>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/explore" element={<Explorer />} />
            <Route path="/artisan/:id" element={<ArtisanProfile />} />
            <Route path="/artwork/:id" element={<ArtworkDetail />} />
            <Route path="/search" element={<AISearch />} />
            <Route path="/wishlist" element={<Wishlist />} />
          </Routes>
        </div>
      </Router>
    </WishlistContext.Provider>
  );
}
