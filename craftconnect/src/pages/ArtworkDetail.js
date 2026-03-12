import React, { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Star, ArrowLeft, MapPin, Package, CheckCircle, XCircle } from 'lucide-react';
import { WishlistContext } from '../App';
import { artworks, artisans } from '../data/data';
import ArtworkCard from '../components/ArtworkCard';
import './ArtworkDetail.css';

export default function ArtworkDetail() {
  const { id } = useParams();
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const artwork = artworks.find(w => w.id === parseInt(id));
  const isWishlisted = wishlist.find(i => i?.id === artwork?.id);

  if (!artwork) return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h2>Artwork not found</h2>
      <Link to="/explore" className="btn-primary" style={{ display: 'inline-flex', marginTop: 24 }}>Back to Explorer</Link>
    </div>
  );

  const artisan = artisans.find(a => a.id === artwork.artisanId);
  const relatedArtworks = artworks.filter(w => w.artisanId === artwork.artisanId && w.id !== artwork.id);

  return (
    <div className="artwork-detail">
      <div className="container">
        <Link to="/explore" className="back-link">
          <ArrowLeft size={16} /> Back to Explore
        </Link>

        <div className="detail-layout fade-in">
          {/* Image */}
          <div className="detail-image-section">
            <div className="detail-img-wrap">
              <img src={artwork.image} alt={artwork.title} />
              {!artwork.available && <div className="detail-sold-badge">Sold Out</div>}
            </div>
          </div>

          {/* Info */}
          <div className="detail-info fade-in-delay-1">
            <div className="detail-breadcrumbs">
              <span className="tag">{artwork.category}</span>
              <span className="detail-region"><MapPin size={12} />{artwork.region}</span>
            </div>

            <h1 className="detail-title">{artwork.title}</h1>

            {artisan && (
              <Link to={`/artisan/${artisan.id}`} className="detail-artisan">
                <img src={artisan.image} alt={artisan.name} />
                <div>
                  <p className="detail-artisan-label">Created by</p>
                  <p className="detail-artisan-name">{artisan.name}</p>
                  <div className="detail-artisan-rating">
                    <Star size={12} fill="var(--gold)" color="var(--gold)" />
                    {artisan.rating} · {artisan.specialty}
                  </div>
                </div>
              </Link>
            )}

            <div className="detail-price">₹{artwork.price.toLocaleString()}</div>

            <p className="detail-description">{artwork.description}</p>

            <div className="detail-availability">
              {artwork.available
                ? <><CheckCircle size={16} color="var(--sage)" /> In Stock – Ships within 7-10 days</>
                : <><XCircle size={16} color="#c0392b" /> Currently Sold Out</>
              }
            </div>

            <div className="detail-actions">
              {artwork.available && (
                <a href={`mailto:artisan@craftconnect.in?subject=Enquiry: ${artwork.title}`} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                  <Package size={16} /> Enquire to Buy
                </a>
              )}
              <button
                className={`wishlist-action-btn ${isWishlisted ? 'active' : ''}`}
                onClick={() => toggleWishlist(artwork)}
              >
                <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
                {isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}
              </button>
            </div>

            {artisan && (
              <div className="craft-heritage-inline">
                <h3>About this Craft</h3>
                <p>{artisan.craftStory}</p>
                <Link to={`/artisan/${artisan.id}`} className="view-artisan-link">
                  View {artisan.name}'s Profile →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Related artworks */}
        {relatedArtworks.length > 0 && (
          <section className="related-section fade-in-delay-2">
            <div className="section-header">
              <span className="section-label">✦ More by this Artisan</span>
              <h2>Other Works by {artisan?.name}</h2>
            </div>
            <div className="grid-3">
              {relatedArtworks.map(w => <ArtworkCard key={w.id} artwork={w} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
