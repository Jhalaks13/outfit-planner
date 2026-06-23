import React, { useState } from 'react';
import { OUTFIT_DATA } from '../data/outfits';
import './OutfitBoard.css';

export default function OutfitBoard() {
  const [activeFilter, setActiveFilter] = useState('all');

  // Simple, human-readable JavaScript array filtering
  const filteredOutfits = activeFilter === 'all' 
    ? OUTFIT_DATA 
    : OUTFIT_DATA.filter(item => item.category === activeFilter);

  return (
    <div className="outfit-board-container">
      <header className="board-header">
        <h2>Style & Outfit Planner</h2>
        <p>Filter your wardrobe pieces or aesthetic inspiration by vibe.</p>
        
        {/* Filter Buttons Navigation */}
        <div className="filter-buttons">
          {['all', 'casual', 'concert', 'formal'].map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </header>

      {/* The Core Grid Layout */}
      {filteredOutfits.length === 0 ? (
        <p className="no-items">No outfits found for this category.</p>
      ) : (
        <div className="outfit-grid">
          {filteredOutfits.map((outfit) => (
            <div key={outfit.id} className="outfit-card">
              <div className="card-image-wrapper">
                <img src={outfit.image} alt={outfit.title} loading="lazy" />
                <span className="category-tag">{outfit.category}</span>
              </div>
              <div className="card-details">
                <h3>{outfit.title}</h3>
                <p>{outfit.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}