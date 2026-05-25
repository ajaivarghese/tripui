from typing import Optional, Union

import chromadb
from fastapi import APIRouter
from pydantic import BaseModel

# from pymongo.server_api import ServerApi

# Initialize the router
router = APIRouter()

client = chromadb.PersistentClient(path="./chroma_db")

# Define the expected request payload from the frontend
class ChromaDBSample(BaseModel):
    eventId: Union[str, int, None] = None
    title: Optional[str] = None


# Changed to .post() as passing a request body in a GET is non-standard
@router.get("/trip/sample/chromadb")
# async def get_chromadb_sample(request: ChromaDBSample):
async def get_chromadb_sample():
    """
    Executes ChromaDB CRUD operations and returns the execution trail
    as a list of messages in the API response.
    """
    api_messages = []
    # Send a ping to confirm a successful connection
    try:
        collection = client.get_or_create_collection(name="mycollections")  
        api_messages.append(
            "Pinged your deployment. You successfully connected to ChromaDB!"
        )

    except Exception as e:
        api_messages.append(e)

    api_messages.append("--- Creating Documents ---")
    # Return the collected messages to the client
    return {"status": "success", "count": collection.count()}

@router.get("/trip/sample/chromadb_adddoc")
async def add_document(id: str, text: str):
    collection = client.get_or_create_collection(name="mycollections")
    collection.add(documents=[text], ids=[id])
    return {"message": f"Document {id} added."}