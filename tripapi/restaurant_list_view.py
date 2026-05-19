from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class RestaurantRequest(BaseModel):
    eventId: str | int | None = None
    title: str | None = None


MOCK_RESTAURANTS = [
    {
        "id": 1,
        "name": "La Trattoria",
        "type": "Italian",
        "rating": 4.8,
        "price": "$$ - $$$",
        "hours": "11:00 AM - 10:00 PM",
        "parking": True,
        "distances": {
            "grand-central": "0.3 mi",
            "times-square": "0.8 mi",
            "plaza-hotel": "1.2 mi",
        },
        "image": "https://via.placeholder.com/150/e53e3e/ffffff?text=Pasta",
        "foods": ["Homemade Pasta", "Wood-fired Pizza", "Tiramisu"],
        "review": "Authentic flavors and a cozy atmosphere. The carbonara is a must-try!",
        "website": "https://example.com",
        "map": "http://google.com/maps",
        "menu": "https://example.com/menu",
        "order": "https://ubereats.com",
    },
    {
        "id": 2,
        "name": "Sushi Zen",
        "type": "Japanese",
        "rating": 4.9,
        "price": "$$$$",
        "hours": "12:00 PM - 11:00 PM",
        "parking": False,
        "distances": {
            "grand-central": "0.6 mi",
            "times-square": "0.2 mi",
            "plaza-hotel": "0.9 mi",
        },
        "image": "https://via.placeholder.com/150/2b6cb0/ffffff?text=Sushi",
        "foods": ["Omakase", "Sashimi", "Miso Soup"],
        "review": "Incredibly fresh fish and masterful presentation. Best sushi in town.",
        "website": "https://example.com",
        "map": "http://google.com/maps",
        "menu": "https://example.com/menu",
        "order": "",
    },
    {
        "id": 3,
        "name": "The Burger Joint",
        "type": "American",
        "rating": 4.5,
        "price": "$",
        "hours": "10:30 AM - 12:00 AM",
        "parking": True,
        "distances": {
            "grand-central": "0.9 mi",
            "times-square": "0.4 mi",
            "plaza-hotel": "0.5 mi",
        },
        "image": "https://via.placeholder.com/150/d69e2e/ffffff?text=Burger",
        "foods": ["Smash Burgers", "Milkshakes", "Truffle Fries"],
        "review": "Greasy, delicious, and exactly what you want from a burger place.",
        "website": "https://example.com",
        "map": "http://google.com/maps",
        "menu": "https://example.com/menu",
        "order": "https://doordash.com",
    },
    {
        "id": 4,
        "name": "Spice Route",
        "type": "Indian",
        "rating": 4.7,
        "price": "$$ - $30 pp",
        "hours": "11:30 AM - 9:30 PM",
        "parking": False,
        "distances": {
            "grand-central": "0.2 mi",
            "times-square": "0.7 mi",
            "plaza-hotel": "1.4 mi",
        },
        "image": "https://via.placeholder.com/150/c05621/ffffff?text=Curry",
        "foods": ["Butter Chicken", "Garlic Naan", "Biryani"],
        "review": "Rich spices and generous portions. The lunch buffet is great value.",
        "website": "https://example.com",
        "map": "http://google.com/maps",
        "menu": "",
        "order": "https://grubhub.com",
    },
    {
        "id": 5,
        "name": "Green Leaf Cafe",
        "type": "Vegan/Healthy",
        "rating": 4.6,
        "price": "$$",
        "hours": "8:00 AM - 4:00 PM",
        "parking": True,
        "distances": {
            "grand-central": "1.1 mi",
            "times-square": "0.8 mi",
            "plaza-hotel": "0.3 mi",
        },
        "image": "https://via.placeholder.com/150/38a169/ffffff?text=Salad",
        "foods": ["Acai Bowls", "Avocado Toast", "Green Smoothies"],
        "review": "Fresh ingredients and very instagrammable. Great for a light brunch.",
        "website": "https://example.com",
        "map": "http://google.com/maps",
        "menu": "https://example.com/menu",
        "order": "https://ubereats.com",
    },
]


@router.post("/trip/restaurant/lists")
async def get_restaurant_list(request: RestaurantRequest):
    """
    Returns the mock list of restaurants for the UI.
    """
    return MOCK_RESTAURANTS
