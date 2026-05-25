from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy import Column, Integer, String, create_engine
from sqlalchemy.orm import Session, declarative_base, sessionmaker

# Initialize the router
router = APIRouter()

# ==========================================
# 1. Database Configuration
# ==========================================
# Replace [YOUR-PASSWORD] with your actual password
# Example: If password is "my@pass", encode it as "my%40pass"
# DATABASE_URL = "postgresql://postgres:f24RU2B4ce0En4V1@db.kxqregicbmzfbaxgtxvz.supabase.co:5432/postgres"
DATABASE_URL = "postgresql://ggjgzpg9:KxOXkHbYeQC4PvCPnHJlgNh7RulxADgL@postgres-service-vpmnv.db.eu-east-1.onmiget.com:5432/tifltqvr"

# Create the SQLAlchemy engine
engine = create_engine(DATABASE_URL)

# Create a configured "Session" class
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Create a Base class for our database models
Base = declarative_base()


# ==========================================
# 2. Database Models & Schemas
# ==========================================
# SQLAlchemy Model (Database Table)
class Item(Base):
    __tablename__ = "items"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    description = Column(String, index=True, nullable=True)


# Create the tables in the database (for demonstration purposes)
# In production, use a migration tool like Alembic instead.
Base.metadata.create_all(bind=engine)


# Pydantic Model (Data Validation for API)
class ItemCreate(BaseModel):
    name: str
    description: str | None = None


class ItemResponse(ItemCreate):
    id: int

    class Config:
        from_attributes = True


# ==========================================
# 3. FastAPI Application Setup
# ==========================================


# Dependency to get the database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ==========================================
# 4. API Endpoints
# ==========================================
@router.get("/trip/sample/postgresql")
async def read_root():
    return {"message": "Successfully connected to FastAPI!"}


@router.post("/trip/sample/postgresql/additem", response_model=ItemResponse)
async def create_item(item: ItemCreate, db: Session = Depends(get_db)):
    # Create a new database record
    db_item = Item(name=item.name, description=item.description)
    db.add(db_item)
    db.commit()
    db.refresh(db_item)
    return db_item


@router.get("/trip/sample/postgresql/items", response_model=list[ItemResponse])
async def read_items(skip: int = 0, limit: int = 10, db: Session = Depends(get_db)):
    # Fetch records from the database
    items = db.query(Item).offset(skip).limit(limit).all()
    return items
