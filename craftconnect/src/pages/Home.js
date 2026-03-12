import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ArrowRight, Star } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard';
import ArtisanCard from '../components/ArtisanCard';
import { trendingArtworks, featuredArtisans, categories, regions, craftOfTheDay, artisans } from '../data/data';
import './Home.css';

export default function Home() {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-pattern" />
        </div>
        <div className="container hero-content fade-in">
          <p className="hero-eyebrow serif">✦ Authentic Indian Crafts</p>
          <h1 className="hero-title">
            Where Every Craft<br />
            <em>Tells a Story</em>
          </h1>
          <p className="hero-subtitle">
            Discover handmade crafts from master artisans across India.<br />
            AI-powered discovery meets centuries of cultural heritage.
          </p>
          <div className="hero-actions">
            <Link to="/search" className="btn-primary">
              <Sparkles size={16} />
              AI Search Crafts
            </Link>
            <Link to="/explore" className="btn-secondary">
              Explore All Crafts
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>200+</strong><span>Artisans</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>1,500+</strong><span>Handmade Crafts</span></div>
            <div className="stat-divider" />
            <div className="stat"><strong>25+</strong><span>Craft Traditions</span></div>
          </div>
        </div>
        <div className="hero-scroll-hint">
          <span>Scroll to explore</span>
          <div className="scroll-line" />
        </div>
      </section>

      {/* Craft of the Day */}
      <section className="cotd section">
        <div className="container">
          <div className="cotd-inner">
            <div className="cotd-text fade-in">
              <span className="section-label">✦ Craft of the Day</span>
              <h2 className="cotd-title">{craftOfTheDay.title}</h2>
              <div className="divider" />
              <p className="cotd-desc">
                {artisans.find(a => a.id === craftOfTheDay.artisanId)?.craftStory}
              </p>
              <div className="cotd-price">₹{craftOfTheDay.price.toLocaleString()}</div>
              <Link to={`/artwork/${craftOfTheDay.id}`} className="btn-primary">
                View Artwork <ArrowRight size={14} />
              </Link>
            </div>
            <div className="cotd-image fade-in-delay-1">
              <img src={craftOfTheDay.image} alt={craftOfTheDay.title} />
              <div className="cotd-badge">
                <Star size={14} fill="var(--gold)" color="var(--gold)" />
                <span>Featured Piece</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section">
        <div className="container">
          <div className="section-header fade-in">
            <span className="section-label">✦ Browse by Craft Type</span>
            <h2>Explore Categories</h2>
          </div>
          <div className="categories-grid fade-in-delay-1">
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/explore?category=${cat.id}`}
                className="category-chip"
              >
                <span className="cat-icon">{cat.icon}</span>
                <div>
                  <div className="cat-label">{cat.label}</div>
                  <div className="cat-desc">{cat.description}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Artworks */}
      <section className="trending section">
        <div className="container">
          <div className="section-header fade-in">
            <span className="section-label">✦ Trending Now</span>
            <h2>Most Loved Crafts</h2>
            <Link to="/explore" className="section-link">View all <ArrowRight size={14} /></Link>
          </div>
          <div className="grid-3 fade-in-delay-1">
            {trendingArtworks.slice(0, 6).map(artwork => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artisans */}
      <section className="featured-artisans section">
        <div className="container">
          <div className="section-header fade-in">
            <span className="section-label">✦ Meet the Masters</span>
            <h2>Featured Artisans</h2>
            <Link to="/explore?tab=artisans" className="section-link">All artisans <ArrowRight size={14} /></Link>
          </div>
          <div className="grid-4 fade-in-delay-1">
            {featuredArtisans.map(artisan => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        </div>
      </section>

      {/* Regions */}
      <section className="regions section">
        <div className="container">
          <div className="section-header fade-in">
            <span className="section-label">✦ Explore by Origin</span>
            <h2>Craft Regions of India</h2>
          </div>
          <div className="regions-grid fade-in-delay-1">
            {regions.map(region => (
              <Link
                key={region.id}
                to={`/explore?region=${region.id}`}
                className="region-card card-hover"
              >
                <img src={region.image} alt={region.label} />
                <div className="region-overlay">
                  <h3>{region.label}</h3>
                  <p>{region.artisans} artisan{region.artisans !== 1 ? 's' : ''}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AI CTA */}
      <section className="ai-cta">
        <div className="container ai-cta-inner fade-in">
          <div className="ai-cta-text">
            <span className="section-label" style={{ color: 'var(--saffron)' }}>✦ AI-Powered Discovery</span>
            <h2>Can't find what you're looking for?</h2>
            <p>Describe what you want in plain language — our AI will match you with the perfect artisan and craft.</p>
          </div>
          <div className="ai-cta-example">
            <div className="example-bubble">"A unique handmade gift for my mom who loves traditional art..."</div>
            <Link to="/search" className="btn-primary">
              <Sparkles size={16} />
              Try AI Search
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="logo-text">✦ CraftConnect</span>
            <p>Preserving India's craft heritage through technology and human connection.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Discover</h4>
              <Link to="/explore">Explore Crafts</Link>
              <Link to="/search">AI Search</Link>
              <Link to="/wishlist">Wishlist</Link>
            </div>
            <div>
              <h4>Craft Types</h4>
              <Link to="/explore?category=painting">Paintings</Link>
              <Link to="/explore?category=pottery">Pottery</Link>
              <Link to="/explore?category=handloom">Handloom</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 CraftConnect. Made with ♥ for India's artisans.</p>
        </div>
      </footer>
    </div>
  );
}
