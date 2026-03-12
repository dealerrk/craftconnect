import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Grid3X3, List } from 'lucide-react';
import ArtworkCard from '../components/ArtworkCard';
import ArtisanCard from '../components/ArtisanCard';
import { artworks, artisans, categories, regions } from '../data/data';
import './Explorer.css';

export default function Explorer() {
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState(searchParams.get('tab') || 'artworks');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [selectedRegion, setSelectedRegion] = useState(searchParams.get('region') || 'all');
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (searchParams.get('tab')) setActiveTab(searchParams.get('tab'));
    if (searchParams.get('category')) setSelectedCategory(searchParams.get('category'));
    if (searchParams.get('region')) setSelectedRegion(searchParams.get('region'));
  }, [searchParams]);

  const filteredArtworks = artworks.filter(w => {
    const catMatch = selectedCategory === 'all' ||
      w.category.toLowerCase().includes(selectedCategory) ||
      w.category.toLowerCase().replace(' ', '-') === selectedCategory;
    const regionMatch = selectedRegion === 'all' || w.region.toLowerCase().includes(selectedRegion);
    return catMatch && regionMatch;
  }).sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0;
  });

  const filteredArtisans = artisans.filter(a => {
    const regionMatch = selectedRegion === 'all' || a.location.toLowerCase().includes(selectedRegion);
    return regionMatch;
  });

  return (
    <div className="explorer">
      <div className="explorer-header">
        <div className="container">
          <h1 className="fade-in">Explore Crafts & Artisans</h1>
          <p className="explorer-subtitle fade-in-delay-1">Discover authentic handmade crafts from across India</p>
          <div className="explorer-tabs">
            <button className={activeTab === 'artworks' ? 'active' : ''} onClick={() => setActiveTab('artworks')}>
              Artworks ({filteredArtworks.length})
            </button>
            <button className={activeTab === 'artisans' ? 'active' : ''} onClick={() => setActiveTab('artisans')}>
              Artisans ({filteredArtisans.length})
            </button>
          </div>
        </div>
      </div>

      <div className="container explorer-body">
        {/* Filters */}
        <div className="explorer-filters">
          <button className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
            <Filter size={16} />
            Filters
            {(selectedCategory !== 'all' || selectedRegion !== 'all') && <span className="filter-dot" />}
          </button>

          <div className={`filter-panel ${showFilters ? 'open' : ''}`}>
            <div className="filter-group">
              <h4>Category</h4>
              <div className="filter-options">
                <button
                  className={selectedCategory === 'all' ? 'active' : ''}
                  onClick={() => setSelectedCategory('all')}
                >All</button>
                {categories.map(c => (
                  <button
                    key={c.id}
                    className={selectedCategory === c.id ? 'active' : ''}
                    onClick={() => setSelectedCategory(c.id)}
                  >
                    {c.icon} {c.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="filter-group">
              <h4>Region</h4>
              <div className="filter-options">
                <button
                  className={selectedRegion === 'all' ? 'active' : ''}
                  onClick={() => setSelectedRegion('all')}
                >All Regions</button>
                {regions.map(r => (
                  <button
                    key={r.id}
                    className={selectedRegion === r.id ? 'active' : ''}
                    onClick={() => setSelectedRegion(r.id)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
            {activeTab === 'artworks' && (
              <div className="filter-group">
                <h4>Sort By</h4>
                <div className="filter-options">
                  {[['default', 'Default'], ['price-low', 'Price: Low to High'], ['price-high', 'Price: High to Low']].map(([v, l]) => (
                    <button key={v} className={sortBy === v ? 'active' : ''} onClick={() => setSortBy(v)}>{l}</button>
                  ))}
                </div>
              </div>
            )}
            <button className="filter-clear" onClick={() => { setSelectedCategory('all'); setSelectedRegion('all'); setSortBy('default'); }}>
              Clear Filters
            </button>
          </div>

          {/* Active filters */}
          {(selectedCategory !== 'all' || selectedRegion !== 'all') && (
            <div className="active-filters">
              {selectedCategory !== 'all' && (
                <span className="active-filter-tag">
                  {categories.find(c => c.id === selectedCategory)?.label}
                  <button onClick={() => setSelectedCategory('all')}>×</button>
                </span>
              )}
              {selectedRegion !== 'all' && (
                <span className="active-filter-tag">
                  {regions.find(r => r.id === selectedRegion)?.label}
                  <button onClick={() => setSelectedRegion('all')}>×</button>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Grid */}
        {activeTab === 'artworks' && (
          <div>
            {filteredArtworks.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">🔍</span>
                <h3>No crafts found</h3>
                <p>Try adjusting your filters</p>
              </div>
            ) : (
              <div className="grid-3">
                {filteredArtworks.map(artwork => (
                  <ArtworkCard key={artwork.id} artwork={artwork} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'artisans' && (
          <div>
            {filteredArtisans.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">👤</span>
                <h3>No artisans found</h3>
                <p>Try adjusting your region filter</p>
              </div>
            ) : (
              <div className="grid-3">
                {filteredArtisans.map(artisan => (
                  <ArtisanCard key={artisan.id} artisan={artisan} />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
