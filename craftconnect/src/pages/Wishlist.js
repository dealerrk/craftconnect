import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Sparkles } from 'lucide-react';
import { WishlistContext } from '../App';
import ArtworkCard from '../components/ArtworkCard';
import './Wishlist.css';

export default function Wishlist() {
  const { wishlist } = useContext(WishlistContext);

  return (
    <div className="wishlist-page">
      <div className="wishlist-header">
        <div className="container">
          <div className="wishlist-header-inner fade-in">
            <Heart size={32} color="var(--clay)" />
            <h1>Your Wishlist</h1>
            <p>{wishlist.length} saved craft{wishlist.length !== 1 ? 's' : ''}</p>
          </div>
        </div>
      </div>

      <div className="container wishlist-body">
        {wishlist.length === 0 ? (
          <div className="wishlist-empty fade-in">
            <div className="empty-heart">
              <Heart size={64} color="var(--pale)" />
            </div>
            <h2>Your wishlist is empty</h2>
            <p>Discover beautiful handmade crafts and save the ones you love.</p>
            <div className="empty-actions">
              <Link to="/explore" className="btn-primary">Explore Crafts</Link>
              <Link to="/search" className="btn-secondary">
                <Sparkles size={14} /> Try AI Search
              </Link>
            </div>
          </div>
        ) : (
          <>
            <div className="grid-3 fade-in">
              {wishlist.map(artwork => (
                <ArtworkCard key={artwork.id} artwork={artwork} />
              ))}
            </div>
            <div className="wishlist-footer fade-in-delay-1">
              <Link to="/explore" className="btn-secondary">Continue Exploring</Link>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
