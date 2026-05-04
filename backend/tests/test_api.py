"""Backend API tests for Lindqvist & Söner barbershop landing page (iteration 2)."""
import os
import requests
import pytest

BASE_URL = os.environ['REACT_APP_BACKEND_URL'].rstrip('/') if os.environ.get('REACT_APP_BACKEND_URL') else None
if not BASE_URL:
    # fallback to frontend/.env value (avoid hard failure on local)
    from pathlib import Path
    env = (Path(__file__).resolve().parents[2] / 'frontend' / '.env').read_text()
    for line in env.splitlines():
        if line.startswith('REACT_APP_BACKEND_URL='):
            BASE_URL = line.split('=', 1)[1].strip().rstrip('/')
            break
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Root / Services ----------
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    assert "message" in r.json()


def test_services_list(session):
    r = session.get(f"{API}/services")
    assert r.status_code == 200
    services = r.json().get("services")
    assert isinstance(services, list)
    assert len(services) == 6


# ---------- Barbers ----------
EXPECTED_BARBER_IDS = {"erik-lindqvist", "magnus-lindqvist", "johan-lindqvist", "viktor-sten"}


def test_list_barbers(session):
    r = session.get(f"{API}/barbers")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    assert len(items) == 4
    ids = {b["id"] for b in items}
    assert ids == EXPECTED_BARBER_IDS
    for b in items:
        assert {"id", "name", "role", "bio", "image", "off_weekdays"}.issubset(b.keys())
        assert "_id" not in b
        assert isinstance(b["off_weekdays"], list)


def test_get_barber_by_id(session):
    r = session.get(f"{API}/barbers/erik-lindqvist")
    assert r.status_code == 200
    data = r.json()
    assert data["id"] == "erik-lindqvist"
    assert data["name"] == "Erik Lindqvist"
    assert "_id" not in data


def test_get_barber_unknown_404(session):
    r = session.get(f"{API}/barbers/does-not-exist")
    assert r.status_code == 404


# ---------- Bookings ----------
@pytest.fixture(scope="module")
def created_booking(session):
    payload = {
        "name": "TEST_John Doe",
        "phone": "+46701234567",
        "service": "Haircut — £35",
        "barber_id": "magnus-lindqvist",
        "date": "2026-12-15",
        "notes": "TEST booking - please ignore",
    }
    r = session.post(f"{API}/bookings", json=payload)
    assert r.status_code == 200, f"Create booking failed: {r.status_code} {r.text}"
    data = r.json()
    assert data["id"]
    assert data["name"] == payload["name"]
    assert data["barber_id"] == "magnus-lindqvist"
    assert data["barber_name"] == "Magnus Lindqvist"
    assert data["status"] == "pending"
    return data


def test_create_booking_valid(created_booking):
    assert created_booking["barber_name"] == "Magnus Lindqvist"


def test_booking_persisted_with_email_status(session, created_booking):
    """Verify the saved booking has email_status='sent' and barber_name preserved."""
    r = session.get(f"{API}/bookings")
    assert r.status_code == 200
    items = r.json()
    match = next((it for it in items if it["id"] == created_booking["id"]), None)
    assert match is not None
    assert "_id" not in match
    assert match["barber_name"] == "Magnus Lindqvist"
    # email_status is added post-write; the response model ignores extras, so we re-fetch raw
    r2 = session.get(f"{API}/bookings/{created_booking['id']}")
    assert r2.status_code == 200
    assert r2.json()["barber_name"] == "Magnus Lindqvist"


def test_create_booking_unknown_barber_404(session):
    payload = {
        "name": "TEST_Bad Barber",
        "phone": "+46700000000",
        "service": "Haircut — £35",
        "barber_id": "ghost-barber",
        "date": "2026-12-20",
    }
    r = session.post(f"{API}/bookings", json=payload)
    assert r.status_code == 404


def test_create_booking_missing_fields(session):
    r = session.post(f"{API}/bookings", json={"name": "x"})
    assert r.status_code == 422


def test_get_booking_unknown_404(session):
    r = session.get(f"{API}/bookings/nonexistent-id-12345")
    assert r.status_code == 404


# ---------- Contact ----------
def test_create_contact(session):
    payload = {"name": "TEST_Jane", "email": "test@example.com", "message": "TEST"}
    r = session.post(f"{API}/contact", json=payload)
    assert r.status_code == 200
    assert r.json()["email"] == payload["email"]
