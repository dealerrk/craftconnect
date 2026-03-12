import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Award, Star, ArrowLeft, BookOpen } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard';
import { artisans, artworks } from '../data/data';
import './ArtisanProfile.css';

export default function ArtisanProfile() {
  const { id } = useParams();
  const artisan = artisans.find(a => a.id === parseInt(id));

  if (!artisan) return (
    <div className="container" style={{ padding: '80px 24px', textAlign: 'center' }}>
      <h2>Artisan not found</h2>
      <Link to="/explore" className="btn-primary" style={{ display: 'inline-flex', marginTop: 24 }}>Back to Explorer</Link>
    </div>
  );

  const artisanArtworks = artworks.filter(w => w.artisanId === artisan.id);

  return (
    <div className="artisan-profile">
      {/* Cover */}
      <div className="profile-cover">
        <img src={artisan.coverImage} alt={artisan.specialty} />
        <div className="profile-cover-overlay" />
        <Link to="/explore" className="back-btn">
          <ArrowLeft size={16} /> Back to Explore
        </Link>
      </div>

      {/* Profile Header */}
      <div className="container">
        <div className="profile-header fade-in">
          <div className="profile-avatar-section">
            <img src={artisan.image} alt={artisan.name} className="profile-avatar" />
          </div>
          <div className="profile-info">
            <div className="profile-badges">
              {artisan.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
            </div>
            <h1 className="profile-name">{artisan.name}</h1>
            <p className="profile-specialty serif">{artisan.specialty}</p>
            <div className="profile-meta">
              <div className="meta-item"><MapPin size={15} />{artisan.location}</div>
              <div className="meta-item"><Award size={15} />{artisan.experience} years experience</div>
              <div className="meta-item">
                <Star size={15} fill="var(--gold)" color="var(--gold)" />
                {artisan.rating} <span style={{ opacity: 0.6 }}>({artisan.reviews} reviews)</span>
              </div>
            </div>
          </div>
          <div className="profile-contact">
            <a href={`mailto:artisan@craftconnect.in`} className="btn-primary">Contact Artisan</a>
          </div>
        </div>

        {/* Story */}
        <div className="profile-story fade-in-delay-1">
          <div className="story-text-section">
            <span className="section-label">✦ Artisan's Story</span>
            <p className="story-text">{artisan.story}</p>
          </div>
          <div className="craft-heritage-section">
            <div className="heritage-card">
              <BookOpen size={24} color="var(--saffron)" />
              <h3>Craft Heritage</h3>
              <p>{artisan.craftStory}</p>
            </div>
          </div>
        </div>

        {/* Artworks */}
        <section className="profile-artworks fade-in-delay-2">
          <div className="section-header">
            <span className="section-label">✦ Portfolio</span>
            <h2>{artisan.name}'s Artworks</h2>
          </div>
          <div className="grid-3">
            {artisanArtworks.map(artwork => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </section>

        {/* Other artisans */}
        <section className="more-artisans">
          <div className="section-header">
            <span className="section-label">✦ Discover More</span>
            <h2>Other Artisans</h2>
          </div>
          <div className="other-artisans-grid">
            {artisans.filter(a => a.id !== artisan.id).slice(0, 3).map(a => (
              <Link key={a.id} to={`/artisan/${a.id}`} className="mini-artisan-card card-hover">
                <img src={a.image} alt={a.name} />
                <div>
                  <h4>{a.name}</h4>
                  <p>{a.specialty}</p>
                  <span>{a.location}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
