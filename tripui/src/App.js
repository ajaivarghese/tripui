import React, { useState } from 'react';
import './App.css';

// --- Itinerary Components ---
import ItineraryList from './ItineraryList';
import ItineraryTimeline from './ItineraryTimeline';
import LocalToursList from './LocalToursList';

// --- Flight Components ---
import FlightBooking from './FlightBooking'; 
import FlightResults from './FlightResults'; 
import FlightPricePassenger from './FlightPricePassenger'; 
import FlightSeatBooking from './FlightSeatBooking';       
import FlightMealPreference from './FlightMealPreference';
import FlightSummary from './FlightSummary';
import FlightConfirmation from './FlightConfirmation';

// --- Surface Transport Components ---
import TrainListMulti from './TrainListMulti';
import BusListMulti from './BusListMulti'; 
import TaxiListMulti from './TaxiListMulti'; 
import RentalBooking from './RentalBooking'; 
import MultiTransportList from './MultiTransportList';

// --- Experience & Accommodation Components ---
import AdventureList from './AdventureList';
import ActivityList from './ActivityList';
import AccommodationList from './AccommodationList';
import LocalTourView from './LocalTourView';
import LocalTourBook from './LocalTourBook';
import AttractionsList from './AttractionsList'; 
import AttractionsBook from './AttractionsBook';

// --- NEW: Restaurant Component ---
import RestaurantList from './RestaurantList';

function App() {
  // ==========================================
  // 1. STATE MANAGEMENT
  // ==========================================
  
  const [currentView, setCurrentView] = useState('home');
  const [searchTerm, setSearchTerm] = useState('');
  const [itineraries, setItineraries] = useState([]);
  const [detailedViewData, setDetailedViewData] = useState(null); 
  
  // Flight Flow Data
  const [flightSearchConfig, setFlightSearchConfig] = useState(null); 
  const [flightResultsData, setFlightResultsData] = useState(null); 
  const [selectedFlightData, setSelectedFlightData] = useState(null); 
  const [passengerConfigData, setPassengerConfigData] = useState(null); 
  const [seatDataConfig, setSeatDataConfig] = useState(null); 
  const [passengerCount, setPassengerCount] = useState(1);
  const [mealConfigData, setMealConfigData] = useState(null); 
  const [summaryData, setSummaryData] = useState(null);
  const [confirmationData, setConfirmationData] = useState(null);

  // Transport Flow Data
  const [trainListData, setTrainListData] = useState(null);
  const [busListData, setBusListData] = useState(null); 
  const [taxiListData, setTaxiListData] = useState(null); 
  const [rentalListData, setRentalListData] = useState(null);
  const [multiTransportData, setMultiTransportData] = useState(null);

  // Experience Flow Data
  const [adventureData, setAdventureData] = useState(null);
  const [activityData, setActivityData] = useState(null);
  const [attractionData, setAttractionData] = useState(null); 
  const [attractionBookHtml, setAttractionBookHtml] = useState(null); 
  const [selectedAttractionItem, setSelectedAttractionItem] = useState(null); 
  const [localTourData, setLocalTourData] = useState(null);
  const [detailedTourViewData, setDetailedTourViewData] = useState(null);
  const [bookTourHtmlData, setBookTourHtmlData] = useState(null); 

  // Restaurant Flow Data (NEW)
  const [restaurantData, setRestaurantData] = useState(null);

  // Loading States
  const [isLoading, setIsLoading] = useState(false);
  const [isDetailsLoading, setIsDetailsLoading] = useState(false);

  // ==========================================
  // 2. API CALLS & HANDLERS
  // ==========================================

  const handleSearch = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setDetailedViewData(null); 

    try {
      const response = await fetch('https://jubilant-couscous-646jj6549p6f4rpx-8000.app.github.dev/trip/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchTerm }),
      });
      const data = await response.json();
      setItineraries(data); 
      setCurrentView('home');
    } catch (error) {
      console.error("Failed to fetch itineraries:", error);
      alert("Failed to reach the search API. Please check your backend.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchItineraryDetails = async (tripId) => {
    setIsDetailsLoading(true);

    try {
      const response = await fetch('https://cuddly-fortnight-4w4xx4vwwwrh4qj-8000.app.github.dev/trip/itinerary/view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trip_id: tripId }),
      });
      
      const data = await response.json();
      setDetailedViewData(data.days); 
      setCurrentView('timeline'); 
    } catch (error) {
      console.error("Failed to fetch itinerary details:", error);
      alert("Failed to load itinerary details.");
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const fetchDetailedLocalTourView = async (tourId, tourTitle) => {
    setIsDetailsLoading(true);
    try {
      const response = await fetch('https://cuddly-fortnight-4w4xx4vwwwrh4qj-8000.app.github.dev/trip/local_tour/view', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tour_id: tourId, title: tourTitle })
      });
      
      const htmlStringData = await response.text();
      setDetailedTourViewData(htmlStringData);
      setCurrentView('localTourView');
    } catch (error) {
      console.error("Failed to fetch detailed local tour content:", error);
      alert("Failed to load local tour details view.");
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const handleInitiateLocalTourBooking = async (tourDetailsPayload) => {
    setIsDetailsLoading(true);
    try {
      const response = await fetch('https://cuddly-fortnight-4w4xx4vwwwrh4qj-8000.app.github.dev/trip/local_tour/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tour: tourDetailsPayload })
      });
      
      const rawHtmlContent = await response.text();
      setBookTourHtmlData(rawHtmlContent);
      setCurrentView('localTourBook');
    } catch (error) {
      console.error("Failed to reach booking entry API:", error);
      alert("Encountered network error reaching checkout endpoint.");
    } finally {
      setIsDetailsLoading(false);
    }
  };

  const clearSearch = () => setSearchTerm('');
  
  const handleBackToHome = () => {
    setDetailedViewData(null);
    setCurrentView('home');
  };

  // ==========================================
  // 3. RENDER UI
  // ==========================================
  return (
    <div className="app-wrapper">
      
      {currentView === 'home' && (
        <div className="search-container">
          <form className="search-form" onSubmit={handleSearch}>
            <div className="input-group">
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search destinations (e.g., London, Tokyo)..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                required 
              />
              {searchTerm && (
                <button type="button" className="clear-btn" onClick={clearSearch}>×</button>
              )}
            </div>
            <button type="submit" className="submit-btn" disabled={isLoading}>
              {isLoading ? 'Searching...' : 'Search Trips'}
            </button>
          </form>
        </div>
      )}

      {isDetailsLoading && (
        <div style={{display: 'flex', justifyContent: 'center', marginTop: '40px'}}>
            <p style={{ color: '#718096', fontWeight: 'bold' }}>Loading details...</p>
        </div>
      )}
      
      {!isDetailsLoading && currentView === 'home' && itineraries.length > 0 && (
        <ItineraryList itineraries={itineraries} onViewDetails={fetchItineraryDetails} />
      )}

      {!isDetailsLoading && currentView === 'timeline' && detailedViewData && (
        <ItineraryTimeline 
          timelineData={detailedViewData} 
          onBack={handleBackToHome} 
          onShowFlightSearch={(configData) => { setFlightSearchConfig(configData); setCurrentView('flightBooking'); }}
          onShowTrainList={(trainData) => { setTrainListData(trainData); setCurrentView('trainList'); }}
          onShowBusList={(busData) => { setBusListData(busData); setCurrentView('busList'); }}
          onShowTaxiList={(taxiData) => { setTaxiListData(taxiData); setCurrentView('taxiList'); }}
          onShowRentalList={(rentalData) => { setRentalListData(rentalData); setCurrentView('rentalList'); }}
          onShowMultiList={(multiData) => { setMultiTransportData(multiData); setCurrentView('multiTransportList'); }}
          onShowAdventureList={(advData) => { setAdventureData(advData); setCurrentView('adventureList'); }}
          onShowActivityList={(actData) => { setActivityData(actData); setCurrentView('activityList'); }}
          onShowAttractionList={(attrData) => { setAttractionData(attrData); setCurrentView('attractionsList'); }}
          onShowAccommodationList={() => setCurrentView('accommodationList')}
          onShowLocalTourList={(localTourData) => { setLocalTourData(localTourData); setCurrentView('localTourList'); }}
          // NEW: Restaurant List handler
          onShowRestaurantList={(restData) => { setRestaurantData(restData); setCurrentView('restaurantList'); }}          
        />
      )}

      {/* --- Experiences / Dining Views --- */}
      {!isDetailsLoading && currentView === 'restaurantList' && (
        <RestaurantList 
          htmlContent={restaurantData} 
          onBack={() => setCurrentView('timeline')}
        />
      )}

      {!isDetailsLoading && currentView === 'attractionsList' && (
        <AttractionsList 
          htmlContent={attractionData} 
          onBack={() => setCurrentView('timeline')}
          onBookAttraction={(bookHtmlString, targetActivity) => {
            setAttractionBookHtml(bookHtmlString);
            setSelectedAttractionItem(targetActivity);
            setCurrentView('attractionsBook');
          }}
        />
      )}

      {!isDetailsLoading && currentView === 'attractionsBook' && (
        <AttractionsBook 
          htmlContent={attractionBookHtml}
          targetItem={selectedAttractionItem}
          onBack={() => setCurrentView('attractionsList')}
        />
      )}

      {/* --- Rest of Sub-view Render Handlers --- */}
      {!isDetailsLoading && currentView === 'flightBooking' && (
        <FlightBooking searchConfig={flightSearchConfig} onBack={() => setCurrentView('timeline')} onShowResults={(resultsData) => { setFlightResultsData(resultsData); setCurrentView('flightResults'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightResults' && (
        <FlightResults flights={flightResultsData} onBack={() => setCurrentView('flightBooking')} onSelectFlight={(flight, passengerConfig) => { setSelectedFlightData(flight); setPassengerConfigData(passengerConfig); setCurrentView('flightPricePassenger'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightPricePassenger' && (
        <FlightPricePassenger flight={selectedFlightData} passengerConfig={passengerConfigData} onBack={() => setCurrentView('flightResults')} onConfirmSeats={(seatData, pCount) => { setSeatDataConfig(seatData); setPassengerCount(pCount); setCurrentView('flightSeatBooking'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightSeatBooking' && (
        <FlightSeatBooking seatData={seatDataConfig} maxSeats={passengerCount} onBack={() => setCurrentView('flightPricePassenger')} onConfirmSeatsFinal={(mealConfig) => { setMealConfigData(mealConfig); setCurrentView('flightMealPreference'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightMealPreference' && (
        <FlightMealPreference mealConfig={mealConfigData} onBack={() => setCurrentView('flightSeatBooking')} onSavePreferences={(summaryDataPayload) => { setSummaryData(summaryDataPayload); setCurrentView('flightSummary'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightSummary' && (
        <FlightSummary summaryData={summaryData} onBack={() => setCurrentView('flightMealPreference')} onPaymentSuccess={(confirmDataPayload) => { setConfirmationData(confirmDataPayload); setCurrentView('flightConfirmation'); }} />
      )}
      {!isDetailsLoading && currentView === 'flightConfirmation' && (
        <FlightConfirmation confirmationData={confirmationData} summaryData={summaryData} onHome={() => { setDetailedViewData(null); setCurrentView('home'); }} />
      )}

      {!isDetailsLoading && currentView === 'trainList' && <TrainListMulti trainData={trainListData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'busList' && <BusListMulti busData={busListData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'taxiList' && <TaxiListMulti taxiData={taxiListData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'rentalList' && <RentalBooking rentalData={rentalListData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'multiTransportList' && <MultiTransportList transportData={multiTransportData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'adventureList' && <AdventureList htmlContent={adventureData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'activityList' && <ActivityList htmlContent={activityData} onBack={() => setCurrentView('timeline')} />}
      {!isDetailsLoading && currentView === 'accommodationList' && <AccommodationList onBack={() => setCurrentView('timeline')} />}

      {!isDetailsLoading && currentView === 'localTourList' && (
        <LocalToursList tourData={localTourData} onBack={() => setCurrentView('timeline')} onClose={() => setCurrentView('timeline')} onViewTourDetails={fetchDetailedLocalTourView} />
      )}
      {!isDetailsLoading && currentView === 'localTourView' && (
        <LocalTourView htmlContent={detailedTourViewData} onBack={() => setCurrentView('localTourList')} onBookNow={handleInitiateLocalTourBooking} />
      )}
      {!isDetailsLoading && currentView === 'localTourBook' && (
        <LocalTourBook htmlContent={bookTourHtmlData} onBack={() => setCurrentView('localTourView')} />
      )}
    </div>
  );
}

export default App;