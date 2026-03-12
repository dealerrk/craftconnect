import React, { useState } from 'react';
import { Sparkles, Send, RefreshCw } from 'lucide-react';
import { Link } from 'react-router-dom';
import ArtworkCard from '../components/ArtworkCard';
import ArtisanCard from '../components/ArtisanCard';
import { artworks, artisans } from '../data/data';
import './AISearch.css';

const SUGGESTIONS = [
  "Handmade wall decor for my living room",
  "A unique gift for my mother who loves traditional art",
  "Eco-friendly sustainable home accessories",
  "Something colorful from Rajasthan for my office",
  "Traditional jewelry or fabric with cultural story",
  "Art piece under ₹5000 for gifting",
];

export default function AISearch() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = async (searchQuery) => {
    const q = searchQuery || query;
    if (!q.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: `You are CraftConnect's AI assistant specializing in Indian handmade crafts and artisans. 
          Given a user's request, you will analyze it and return a JSON response ONLY (no markdown, no preamble).
          
          Available craft categories: Painting (Madhubani, Warli, tribal art), Pottery (Blue pottery, terracotta), Handloom (Pashmina, silk), Embroidery (Kutchi, Kantha), Metal Craft (Dhokra, brassware), Bamboo Craft.
          Available regions: Rajasthan, Kashmir, Bihar, Northeast India, Gujarat, Chhattisgarh.
          
          Return this exact JSON structure:
          {
            "summary": "Brief analysis of what the user wants (2 sentences)",
            "recommendedCategories": ["category1", "category2"],
            "recommendedRegions": ["region1", "region2"],
            "craftStory": "Cultural story about the most relevant craft type (3-4 sentences)",
            "artisanIds": [1, 2, 3],
            "artworkIds": [1, 4, 7],
            "personalizedMessage": "Warm, personal recommendation message (2 sentences)"
          }
          
          Artisan IDs (1-6): 1=Meera Devi (Madhubani, Bihar), 2=Ramesh Kumawat (Blue Pottery, Rajasthan), 3=Fatima Sultan (Pashmina, Kashmir), 4=Thangal Raju (Bamboo, Northeast), 5=Anandi Bai (Dhokra, Chhattisgarh), 6=Suresh Prajapati (Embroidery, Gujarat).
          Artwork IDs (1-18) corresponding to artisans 1-6 (3 artworks each).
          
          Match 2-3 artisans and 3-4 artworks to the user's request. Return ONLY valid JSON.`,
          messages: [{ role: 'user', content: q }]
        })
      });

      const data = await response.json();
      const text = data.content?.[0]?.text || '';
      
      let parsed;
      try {
        parsed = JSON.parse(text.replace(/```json|```/g, '').trim());
      } catch {
        parsed = {
          summary: "I found some beautiful crafts that might interest you!",
          recommendedCategories: [],
          recommendedRegions: [],
          craftStory: "India's rich craft heritage spans thousands of years, with each region offering unique artistic traditions passed down through generations.",
          artisanIds: [1, 2, 3],
          artworkIds: [1, 4, 7, 13],
          personalizedMessage: "Here are some handpicked recommendations just for you."
        };
      }

      const matchedArtisans = artisans.filter(a => parsed.artisanIds?.includes(a.id));
      const matchedArtworks = artworks.filter(w => parsed.artworkIds?.includes(w.id));

      setResult({ ...parsed, matchedArtisans, matchedArtworks });
    } catch (err) {
      setError('Search failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-search">
      <div className="ai-search-hero">
        <div className="container">
          <div className="ai-hero-content fade-in">
            <span className="section-label" style={{ color: 'var(--saffron)' }}>✦ AI CraftMatch</span>
            <h1>Find Your Perfect Craft</h1>
            <p>Describe what you're looking for in plain language — our AI understands context, culture, and intent.</p>

            <div className="search-bar">
              <input
                type="text"
                value={query}
                onChange={e => setQuery(e.target.value)}
                placeholder="e.g. Handmade wall decor for my living room..."
                onKeyDown={e => e.key === 'Enter' && handleSearch()}
                className="search-input"
              />
              <button
                className="search-btn"
                onClick={() => handleSearch()}
                disabled={loading || !query.trim()}
              >
                {loading ? <RefreshCw size={18} className="spin" /> : <Send size={18} />}
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>

            <div className="suggestions">
              <span className="suggestions-label">Try:</span>
              {SUGGESTIONS.map(s => (
                <button
                  key={s}
                  className="suggestion-pill"
                  onClick={() => { setQuery(s); handleSearch(s); }}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="container search-loading">
          <div className="loading-card">
            <div className="loading-sparkle">
              <Sparkles size={32} color="var(--saffron)" />
            </div>
            <p>Our AI is discovering the perfect crafts for you...</p>
            <div className="loading-dots-row">
              <div className="loading-dot" />
              <div className="loading-dot" />
              <div className="loading-dot" />
            </div>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="container">
          <div className="error-card">{error}</div>
        </div>
      )}

      {/* Results */}
      {result && !loading && (
        <div className="container search-results fade-in">
          {/* AI Summary */}
          <div className="ai-summary-card">
            <div className="ai-summary-icon">
              <Sparkles size={20} color="var(--saffron)" />
            </div>
            <div>
              <h3>AI Analysis</h3>
              <p>{result.summary}</p>
              <p className="ai-personalized">{result.personalizedMessage}</p>
            </div>
          </div>

          {/* Craft Story */}
          <div className="craft-story-card">
            <span className="section-label">✦ Cultural Story</span>
            <p className="craft-story-text serif">{result.craftStory}</p>
          </div>

          {/* Filters shown */}
          {(result.recommendedCategories?.length > 0 || result.recommendedRegions?.length > 0) && (
            <div className="result-filters">
              <span>Matched:</span>
              {result.recommendedCategories?.map(c => <span key={c} className="tag">{c}</span>)}
              {result.recommendedRegions?.map(r => <span key={r} className="tag">{r}</span>)}
            </div>
          )}

          {/* Artisans */}
          {result.matchedArtisans?.length > 0 && (
            <section className="result-section">
              <h2>Recommended Artisans</h2>
              <div className="grid-3">
                {result.matchedArtisans.map(a => <ArtisanCard key={a.id} artisan={a} />)}
              </div>
            </section>
          )}

          {/* Artworks */}
          {result.matchedArtworks?.length > 0 && (
            <section className="result-section">
              <h2>Matching Artworks</h2>
              <div className="grid-4">
                {result.matchedArtworks.map(w => <ArtworkCard key={w.id} artwork={w} />)}
              </div>
            </section>
          )}

          <div className="result-cta">
            <Link to="/explore" className="btn-secondary">Browse All Crafts</Link>
            <button onClick={() => { setResult(null); setQuery(''); }} className="btn-primary">
              New Search
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
