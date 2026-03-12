import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Award } from 'lucide-react';
import './ArtisanCard.css';

export default function ArtisanCard({ artisan }) {
  return (
    <Link to={`/artisan/${artisan.id}`} className="artisan-card card-hover">
      <div className="artisan-cover">
        <img src={artisan.coverImage} alt={artisan.specialty} loading="lazy" />
        <div className="artisan-cover-overlay" />
      </div>
      <div className="artisan-card-body">
        <div className="artisan-avatar-wrap">
          <img src={artisan.image} alt={artisan.name} className="artisan-avatar" />
        </div>
        <div className="artisan-card-info">
          <h3 className="artisan-name">{artisan.name}</h3>
          <p className="artisan-specialty serif">{artisan.specialty}</p>
          <div className="artisan-meta">
            <span><MapPin size={12} />{artisan.location}</span>
            <span><Award size={12} />{artisan.experience} yrs</span>
          </div>
          <div className="artisan-stats">
            <div className="artisan-rating">
              <Star size={13} fill="var(--gold)" color="var(--gold)" />
              <span>{artisan.rating}</span>
              <span className="reviews">({artisan.reviews} reviews)</span>
            </div>
          </div>
          <div className="artisan-tags">
            {artisan.tags.slice(0, 3).map(tag => (
              <span key={tag} className="tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
