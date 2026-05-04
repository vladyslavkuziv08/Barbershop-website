from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import asyncio
import logging
import resend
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

# Resend config
resend.api_key = os.environ.get('RESEND_API_KEY', '')
SENDER_EMAIL = os.environ.get('SENDER_EMAIL', 'onboarding@resend.dev')
NOTIFY_EMAIL = os.environ.get('NOTIFY_EMAIL', 'vladkuziv08@gmail.com')

# Create the main app without a prefix
app = FastAPI(title="Lindqvist & Söner API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class Barber(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str
    name: str
    role: str
    bio: str
    image: str
    off_weekdays: List[int] = Field(default_factory=list)


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    service: str
    barber_id: Optional[str] = None
    barber_name: Optional[str] = None
    date: str
    time: Optional[str] = ""
    notes: Optional[str] = ""
    status: str = "pending"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class BookingCreate(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    phone: str = Field(min_length=4, max_length=40)
    service: str = Field(min_length=1, max_length=80)
    barber_id: Optional[str] = None
    date: str = Field(min_length=1, max_length=40)
    time: Optional[str] = ""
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


# ---------- Seed data ----------
SEED_BARBERS = [
    {
        "id": "erik-lindqvist",
        "name": "Erik Lindqvist",
        "role": "Founder · Master Barber",
        "bio": "Three decades at the chair. Precision cuts and straight-razor shaves in the Scandinavian tradition.",
        "image": "https://images.unsplash.com/photo-1603570411670-b379206f9009?auto=format&fit=crop&w=700&q=75",
        "off_weekdays": [0, 6],
    },
    {
        "id": "magnus-lindqvist",
        "name": "Magnus Lindqvist",
        "role": "Senior Barber",
        "bio": "Known for modern tailored cuts and beard architecture. Trained in Copenhagen and Berlin.",
        "image": "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=75",
        "off_weekdays": [0, 6],
    },
    {
        "id": "johan-lindqvist",
        "name": "Johan Lindqvist",
        "role": "Barber",
        "bio": "Classic gentleman cuts and hot-towel shaves. The house's quiet craftsman.",
        "image": "https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=700&q=75",
        "off_weekdays": [0, 1],
    },
    {
        "id": "viktor-sten",
        "name": "Viktor Stén",
        "role": "Barber",
        "bio": "Sharp fades, textured crops and a steady ear for the right conversation.",
        "image": "https://images.unsplash.com/photo-1562124811-c09b508b50d6?auto=format&fit=crop&w=700&q=75",
        "off_weekdays": [0, 3],
    },
]


async def seed_barbers():
    existing = await db.barbers.count_documents({})
    if existing == 0:
        await db.barbers.insert_many([dict(b) for b in SEED_BARBERS])


# ---------- Email ----------
def _build_booking_email_html(b: Booking) -> str:
    rows = [
        ("Name", b.name),
        ("Phone", b.phone),
        ("Barber", b.barber_name or "Any available"),
        ("Service", b.service),
        ("Preferred date", b.date),
        ("Preferred time", b.time or "—"),
        ("Notes", (b.notes or "—").replace("\n", "<br/>")),
        ("Submitted", b.created_at.strftime("%Y-%m-%d %H:%M UTC")),
        ("Booking ID", b.id),
    ]
    rows_html = "".join(
        f'<tr><td style="padding:10px 16px;border-bottom:1px solid #E5E1D8;color:#5A5A55;'
        f'font:12px/1.4 -apple-system,Segoe UI,Roboto,sans-serif;text-transform:uppercase;'
        f'letter-spacing:0.18em;width:160px;">{label}</td>'
        f'<td style="padding:10px 16px;border-bottom:1px solid #E5E1D8;color:#1C1C1A;'
        f'font:15px/1.5 -apple-system,Segoe UI,Roboto,sans-serif;">{value}</td></tr>'
        for label, value in rows
    )
    return f"""
<!doctype html>
<html><body style="margin:0;padding:0;background:#F2EFE9;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F2EFE9;padding:32px 0;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0"
             style="background:#F9F8F6;border:1px solid #E5E1D8;max-width:600px;width:100%;">
        <tr><td style="padding:36px 36px 8px 36px;">
          <p style="margin:0 0 6px 0;font:11px/1 -apple-system,Segoe UI,Roboto,sans-serif;
                    text-transform:uppercase;letter-spacing:0.32em;color:#B08D57;">
            New booking request
          </p>
          <h1 style="margin:0;font:500 32px/1.1 'Playfair Display',Georgia,serif;color:#1C1C1A;">
            Lindqvist &amp; Söner
          </h1>
        </td></tr>
        <tr><td style="padding:24px 36px 36px 36px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0"
                 style="border-top:1px solid #E5E1D8;">
            {rows_html}
          </table>
          <p style="margin:24px 0 0 0;font:13px/1.6 -apple-system,Segoe UI,Roboto,sans-serif;color:#5A5A55;">
            Please call the client to confirm the appointment time.
          </p>
        </td></tr>
        <tr><td style="padding:18px 36px;background:#1C1C1A;color:#DBC7A6;
                      font:11px/1.4 -apple-system,Segoe UI,Roboto,sans-serif;
                      text-transform:uppercase;letter-spacing:0.22em;">
          Storgatan 12 · Växjö, Sweden
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>
""".strip()


def _build_booking_email_text(b: Booking) -> str:
    return (
        f"NEW BOOKING REQUEST — Lindqvist & Söner\n\n"
        f"Name: {b.name}\n"
        f"Phone: {b.phone}\n"
        f"Barber: {b.barber_name or 'Any available'}\n"
        f"Service: {b.service}\n"
        f"Preferred date: {b.date}\n"
        f"Preferred time: {b.time or '—'}\n"
        f"Notes: {b.notes or '—'}\n"
        f"Booking ID: {b.id}\n"
        f"Submitted: {b.created_at.strftime('%Y-%m-%d %H:%M UTC')}\n"
    )


async def send_booking_email(b: Booking) -> dict:
    if not resend.api_key:
        raise RuntimeError("RESEND_API_KEY is not configured")

    params = {
        "from": SENDER_EMAIL,
        "to": [NOTIFY_EMAIL],
        "subject": f"New booking · {b.name} · {b.date}",
        "html": _build_booking_email_html(b),
        "text": _build_booking_email_text(b),
        "reply_to": [NOTIFY_EMAIL],
    }
    return await asyncio.to_thread(resend.Emails.send, params)


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Lindqvist & Söner API"}


@api_router.get("/barbers", response_model=List[Barber])
async def list_barbers():
    items = await db.barbers.find({}, {"_id": 0}).to_list(100)
    return items


@api_router.get("/barbers/{barber_id}", response_model=Barber)
async def get_barber(barber_id: str):
    doc = await db.barbers.find_one({"id": barber_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Barber not found")
    return doc


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate):
    data = payload.model_dump()

    barber_name: Optional[str] = None
    if data.get("barber_id"):
        barber = await db.barbers.find_one({"id": data["barber_id"]}, {"_id": 0})
        if not barber:
            raise HTTPException(status_code=404, detail="Barber not found")
        barber_name = barber["name"]

    booking = Booking(**data, barber_name=barber_name)

    # Persist
    doc = booking.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.bookings.insert_one(doc)

    # Send email — surface failures so frontend can react
    try:
        result = await send_booking_email(booking)
        await db.bookings.update_one(
            {"id": booking.id},
            {"$set": {"email_status": "sent", "email_id": result.get("id")}},
        )
    except Exception as e:
        logger.exception("Failed to send booking email")
        await db.bookings.update_one(
            {"id": booking.id},
            {"$set": {"email_status": "failed", "email_error": str(e)}},
        )
        raise HTTPException(status_code=502, detail=f"Booking saved but email delivery failed: {e}")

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


@app.on_event("startup")
async def on_startup():
    await seed_barbers()
    if not resend.api_key:
        logger.warning("RESEND_API_KEY is not set — booking emails will fail.")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
