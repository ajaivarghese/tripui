# main.py
import accommodation
import activity_list_view
import adventure_list_view
import attraction_book_view
import attraction_list_view
import bus_list_view
import flight_booking_view
import flight_list_view
import flight_meal_view
import flight_passenger_view
import flight_seat_view
import flight_summary_view
import itinerary_view
import local_tour
import local_tour_book
import local_tour_list
import local_tour_view
import mongodb_sample
import chromadb_sample
import rental_vehicle_view
import restaurant_list_view  # --- NEW IMPORT ---
import taxi_list_view
import train_list_view
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="Travel Itinerary API")

origins = [
    "https://travelapi.myvnc.com",
    "http://travelapi.myvnc.com",
    "http://localhost:5173",
    "http://localhost:8000",
]

# Enable CORS for React frontend[cite: 5]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Include Routers[cite: 5] ---
app.include_router(itinerary_view.router)
app.include_router(flight_booking_view.router)
app.include_router(flight_list_view.router)
app.include_router(flight_passenger_view.router)
app.include_router(flight_seat_view.router)
app.include_router(flight_meal_view.router)
app.include_router(flight_summary_view.router)
app.include_router(train_list_view.router)
app.include_router(bus_list_view.router)
app.include_router(taxi_list_view.router)
app.include_router(rental_vehicle_view.router)
app.include_router(adventure_list_view.router)
app.include_router(activity_list_view.router)
app.include_router(attraction_list_view.router)
app.include_router(attraction_book_view.router)
app.include_router(accommodation.router)
app.include_router(local_tour.router)
app.include_router(local_tour_list.router)
app.include_router(local_tour_view.router)
app.include_router(local_tour_book.router)
app.include_router(restaurant_list_view.router)  # --- NEW ROUTER INCLUSION ---
app.include_router(mongodb_sample.router)
#app.include_router(postgresql_sample.router)
app.include_router(chromadb_sample.router)


# --- Request Model for Search[cite: 5] ---
class SearchRequest(BaseModel):
    query: str


# --- Mock Data (Matching list_itinerary.html)[cite: 5] ---
MOCK_TRIPS = [
    {
        "id": "trip_001",
        "title": "The London & Countryside Escape",
        "origin": "JFK",
        "destination": "LHR",
        "stops": "2 Stops",
        "duration": "3 Days",
        "hotelType": "5★ Hotel",
        "flightClass": "Business Class",
        "price": 2450,
    },
    {
        "id": "trip_002",
        "title": "Parisian Weekend Getaway",
        "origin": "JFK",
        "destination": "CDG",
        "stops": "Non-stop",
        "duration": "2 Days",
        "hotelType": "Boutique Stay",
        "flightClass": "Economy",
        "price": 1100,
    },
    {
        "id": "trip_003",
        "title": "Tokyo Cultural Immersion",
        "origin": "JFK",
        "destination": "HND",
        "stops": "1 Stop",
        "duration": "5 Days",
        "hotelType": "Ryokan",
        "flightClass": "Premium Econ",
        "price": 3200,
    },
]


# --- Endpoint[cite: 5] ---
@app.post("/trip/search")
async def search_trips(request: SearchRequest):
    """
    Returns the high-level list of itineraries[cite: 5].
    """
    return MOCK_TRIPS
