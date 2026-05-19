import React, { useState } from 'react';
import './RestaurantList.css';

// Extracted Data Database
const initialStays = [
  {
    id: 1,
    name: "Bella Vita Trattoria",
    type: "Fine Dining",
    rating: 4.8,
    price: "$$$",
    image: "https://via.placeholder.com/150/2d3748/ffffff?text=Italian",
    location: "South Oyster Bay Rd",
    review: "The handmade pasta is phenomenal and the wine pairings are exquisite.",
    amenities: ["Full Bar", "Valet Parking", "Outdoor Seating", "Gluten-Free Options"],
    website: "https://example.com", 
    map: "https://www.openstreetmap.org/search?query=South+Oyster+Bay+Rd"
  },
  {
    id: 2,
    name: "The Rusty Spoon Diner",
    type: "Casual",
    rating: 4.4,
    price: "$$",
    image: "https://via.placeholder.com/150/ed8936/ffffff?text=Diner",
    location: "Old Country Road",
    review: "A classic staple. Huge portions and the best pancakes in town.",
    amenities: ["All-Day Breakfast", "Free Parking", "Kid Friendly", "Takeout"],
    website: "https://example.com", 
    map: "https://www.openstreetmap.org/search?query=Old+Country+Road"
  },
  {
    id: 3,
    name: "Manetto Hill Roast",
    type: "Cafe",
    rating: 4.7,
    price: "$",
    image: "https://via.placeholder.com/150/48bb78/ffffff?text=Cafe",
    location: "Manetto Hill Plaza",
    review: "Perfect spot for a quiet afternoon. The artisanal pour-overs are fantastic.",
    amenities: ["Free WiFi", "Vegan Pastries", "Co-working Space"],
    website: "https://example.com", 
    map: "https://www.openstreetmap.org/search?query=Manetto+Hill"
  },
  {
    id: 4,
    name: "Zen Sushi Lounge",
    type: "Fine Dining",
    rating: 4.9,
    price: "$$$$",
    image: "https://via.placeholder.com/150/63b3ed/ffffff?text=Sushi",
    location: "Morton Village",
    review: "Incredible omakase experience. The fish is flown in fresh daily.",
    amenities: ["Omakase", "Sake Bar", "Private Rooms", "Reservations Required"],
    website: "https://example.com", 
    map: "https://www.openstreetmap.org/search?query=Morton+Village"
  }
];

const RestaurantList = ({ onBack }) => {
  // State Management
  const [activeTab, setActiveTab] = useState('list');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTime, setSelectedTime] = useState('7:30 PM');
  const [expandedCards, setExpandedCards] = useState({});

  const toggleCard = (id) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const bookStay = (stayName) => {
    alert(`Reservation Initiated!\n\nRestaurant: ${stayName}\nTime: ${selectedTime}\n\nYou will now be redirected to the booking system.`);
  };

  // Search Filtering Logic
  const filteredStays = initialStays.filter(stay => {
    const input = searchTerm.toLowerCase().trim();
    if (!input) return true;
    const matchName = stay.name.toLowerCase().includes(input);
    const matchType = stay.type.toLowerCase().includes(input);
    const matchAmenities = stay.amenities.some(amenity => amenity.toLowerCase().includes(input));
    return matchName || matchType || matchAmenities;
  });

  return (
    <div className="restaurant-container">
      <button className="back-btn" onClick={onBack}>← Back</button>
      <h1>Dining Options</h1>

      {/* Summary Card */}
      <div className="summary-card">
        <div className="summary-item">
          <span className="sum-label">City</span>
          <span className="sum-value"><span className="sum-icon">📍</span> Plainview, NY</span>
        </div>
        <div className="divider"></div>
        <div className="summary-item">
          <span className="sum-label">Date</span>
          <span className="sum-value"><span className="sum-icon">📅</span> May 18</span>
        </div>
        <div className="divider"></div>
        <div className="summary-item">
          <span className="sum-label">Time</span>
          <span className="sum-value">
            <span className="sum-icon">⏰</span> 
            <select 
              className="time-select" 
              value={selectedTime} 
              onChange={(e) => setSelectedTime(e.target.value)}
            >
              {['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM'].map(time => (
                <option key={time} value={time}>{time}</option>
              ))}
            </select>
          </span>
        </div>
        <div className="divider"></div>
        <div className="summary-item">
          <span className="sum-label">Party Size</span>
          <span className="sum-value"><span className="sum-icon">👥</span> 4 People</span>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="tabs-nav">
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`} 
          onClick={() => setActiveTab('list')}
        >
          📄 List View
        </button>
        <button 
          className={`tab-btn ${activeTab === 'map' ? 'active' : ''}`} 
          onClick={() => setActiveTab('map')}
        >
          🗺️ Map View
        </button>
      </div>

      {/* Tab Content: List */}
      {activeTab === 'list' && (
        <div className="tab-content active">
          <div className="search-wrapper">
            <input 
              type="text" 
              className="search-input" 
              placeholder="Search cuisines, restaurants, features..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>

          <div id="stay-list">
            {filteredStays.length === 0 ? (
              <div id="no-results" style={{ display: 'block' }}>
                <div style={{ fontSize: '40px' }}>🍽️</div>
                <p>No restaurants found matching your search.</p>
              </div>
            ) : (
              filteredStays.map(stay => {
                let typeClass = 'type-casual';
                if (stay.type.includes('Fine Dining')) typeClass = 'type-finedining';
                if (stay.type.includes('Cafe')) typeClass = 'type-cafe';

                return (
                  <div key={stay.id} className={`stay-card ${expandedCards[stay.id] ? 'open' : ''}`}>
                    <div className="card-header" onClick={() => toggleCard(stay.id)}>
                      <div className="header-image">
                        <img src={stay.image} alt={stay.name} />
                      </div>
                      <div className="header-content">
                        <div className="badge-row">
                          <span className={`stay-type ${typeClass}`}>{stay.type}</span>
                        </div>
                        <div className="stay-title">{stay.name}</div>
                        <div className="stay-location">📍 {stay.location}</div>
                        <div className="rating">★ {stay.rating}</div>
                      </div>
                      <div className="header-right">
                        <span className="price-badge">{stay.price}</span>
                        <span className="chevron">▼</span>
                      </div>
                    </div>

                    <div className="card-body">
                      <div className="body-inner">
                        <span className="section-title">What people say</span>
                        <div className="review-summary">"{stay.review}"</div>

                        <span className="section-title">Restaurant Features</span>
                        <div className="amenities-grid">
                          {stay.amenities.map(amenity => (
                            <span key={amenity} className="amenity-tag">{amenity}</span>
                          ))}
                        </div>

                        <div className="action-footer">
                          <a href={stay.website} target="_blank" rel="noreferrer" className="btn btn-web">🌐 Menu</a>
                          <a href={stay.map} target="_blank" rel="noreferrer" className="btn btn-map">🗺️ Directions</a>
                          <button className="btn btn-book" onClick={() => bookStay(stay.name)}>🍽️ Reserve Table</button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* Tab Content: Map */}
      {activeTab === 'map' && (
        <div className="tab-content active">
          <div className="map-wrapper">
            <iframe 
              title="Restaurants Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-73.5000%2C40.7600%2C-73.4500%2C40.7900&amp;layer=mapnik">
            </iframe>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantList;