from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="Lindqvist & Söner API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    service: str
    date: str  # ISO date string (YYYY-MM-DD)
    time: str  # HH:MM
    notes: Optional[str] = ""
    status: str = "pending"  # pending | confirmed | cancelled
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class BookingCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=4, max_length=40)
    service: str = Field(min_length=1, max_length=80)
    date: str
    time: str
    notes: Optional[str] = ""


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ContactCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: str = Field(min_length=3, max_length=160)
    message: str = Field(min_length=1, max_length=2000)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Lindqvist & Söner API"}


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    booking = Booking(**payload.model_dump())
    doc = booking.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.bookings.insert_one(doc)
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    items = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for it in items:
        if isinstance(it.get('created_at'), str):
            try:
                it['created_at'] = datetime.fromisoformat(it['created_at'])
            except ValueError:
                it['created_at'] = datetime.now(timezone.utc)
    return items


@api_router.get("/bookings/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str):
    doc = await db.bookings.find_one({"id": booking_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Booking not found")
    if isinstance(doc.get('created_at'), str):
        try:
            doc['created_at'] = datetime.fromisoformat(doc['created_at'])
        except ValueError:
            doc['created_at'] = datetime.now(timezone.utc)
    return doc


@api_router.post("/contact", response_model=ContactMessage)
async def create_contact(payload: ContactCreate):
    msg = ContactMessage(**payload.model_dump())
    doc = msg.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.contacts.insert_one(doc)
    return msg


@api_router.get("/services")
async def list_services():
    return {
        "services": [
            {"slug": "haircut", "name": "Haircut", "price": "£35", "duration": "45 min",
             "description": "Tailored consultation, precision cut, wash and finishing style."},
            {"slug": "beard-trim", "name": "Beard Trim", "price": "£20", "duration": "25 min",
             "description": "Shaping, line-up and conditioning with warm oils."},
            {"slug": "full-grooming", "name": "Full Grooming", "price": "£60", "duration": "75 min",
             "description": "Signature haircut paired with a classic hot towel shave."},
            {"slug": "hot-towel-shave", "name": "Hot Towel Shave", "price": "£30", "duration": "40 min",
             "description": "Traditional straight razor shave with warm towels and balms."},
            {"slug": "hair-beard-combo", "name": "Hair & Beard", "price": "£50", "duration": "60 min",
             "description": "Haircut combined with beard sculpting and detailing."},
            {"slug": "kids-cut", "name": "Young Gentlemen", "price": "£25", "duration": "30 min",
             "description": "Relaxed and attentive cut for boys aged twelve and under."},
        ]
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
