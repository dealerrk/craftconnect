import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { WishlistContext } from '../App';
import { artisans } from '../data/data';
import './ArtworkCard.css';

export default function ArtworkCard({ artwork, compact }) {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const isWishlisted = wishlist.find(i => i.id === artwork.id);
  const artisan = artisans.find(a => a.id === artwork.artisanId);

  return (
    <div className={`artwork-card card-hover ${compact ? 'compact' : ''}`}>
      <div className="artwork-img-wrap">
        <img src={artwork.image} alt={artwork.title} loading="lazy" />
        {!artwork.available && <div className="sold-out-badge">Sold Out</div>}
        <button
          className={`wishlist-toggle ${isWishlisted ? 'active' : ''}`}
          onClick={(e) => { e.preventDefault(); toggleWishlist(artwork); }}
          title={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
        <div className="artwork-overlay">
          <Link to={`/artwork/${artwork.id}`} className="view-btn">View Details</Link>
        </div>
      </div>
      <div className="artwork-info">
        <div className="artwork-meta">
          <span className="tag">{artwork.category}</span>
          <span className="artwork-region">{artwork.region}</span>
        </div>
        <Link to={`/artwork/${artwork.id}`} className="artwork-title">{artwork.title}</Link>
        {artisan && (
          <Link to={`/artisan/${artisan.id}`} className="artwork-artisan">
            by {artisan.name}
          </Link>
        )}
        <div className="artwork-footer">
          <span className="artwork-price">₹{artwork.price.toLocaleString()}</span>
          {artisan && (
            <div className="artwork-rating">
              <Star size={12} fill="var(--gold)" color="var(--gold)" />
              <span>{artisan.rating}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
