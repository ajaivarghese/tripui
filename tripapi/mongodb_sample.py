from typing import Optional, Union

import pymongo
from fastapi import APIRouter
from pydantic import BaseModel

# from pymongo.server_api import ServerApi

# Initialize the router
router = APIRouter()


# Define the expected request payload from the frontend
class MongoDBSample(BaseModel):
    eventId: Union[str, int, None] = None
    title: Optional[str] = None


# Changed to .post() as passing a request body in a GET is non-standard
@router.get("/trip/sample/mongodb")
# async def get_mongodb_sample(request: MongoDBSample):
async def get_mongodb_sample():
    """
    Executes MongoDB CRUD operations and returns the execution trail
    as a list of messages in the API response.
    """
    api_messages = []

    # public_ip = urllib.request.urlopen("https://ipify.org").read().decode("utf8")
    uri = "mongodb+srv://iaway_admin:GzwYMTP7QpDd9zPY@cluster0.ootyyq2.mongodb.net/?appName=Cluster0"

    client = pymongo.AsyncMongoClient(uri)
    db = client["sample_airbnb"]
    collection = db["listingsAndReviews"]

    # Send a ping to confirm a successful connection
    try:
        client.admin.command("ping")
        api_messages.append(
            "Pinged your deployment. You successfully connected to MongoDB!"
        )

        api_messages.append("--- Reading Documents ---")
        # Find a single document by a specific field
        alice = await collection.find_one({"name": "Ribeira Charming Duplex"})
        if alice is not None:
            user_name = alice.get("name")
        # Cast to string so the ObjectId doesn't break JSON serialization
        api_messages.append(f"Found Alice: {user_name}")

        # ==========================================
        # D: DELETE
        # ==========================================
        api_messages.append("--- Deleting Documents ---")

        # Delete a single document
        await collection.delete_one({"name": "Horto flat with small garden"})
        api_messages.append("Deleted Horto flat with small garden22.")

    except Exception as e:
        api_messages.append(e)

    # Initialize a list to hold our response messages

    # 1. Connect to the local MongoDB server
    #    client = AsyncMongoClient(
    #        "mongodb://cuddly-fortnight-4w4xx4vwwwrh4qj-27017.app.github.dev:27017/"
    #    )

    # 2. Access (or create) a database and collection
    #    db = client["company_db"]
    #    collection = db["employees"]

    # ==========================================
    # C: CREATE (Insert)
    # ==========================================
    api_messages.append("--- Creating Documents ---")

    # Insert a single document
    #   employee_data = {"name": "Alice Smith", "role": "Engineer", "salary": 85000}
    #   insert_result = await collection.insert_one(employee_data)
    #   api_messages.append(f"Inserted one document with ID: {insert_result.inserted_id}")

    # Close the database connection when finished
    #   client.close()

    # Return the collected messages to the client
    return {
        "status": "success",
        "message": "Called Mongo DB",
        "execution_logs": api_messages,
    }
