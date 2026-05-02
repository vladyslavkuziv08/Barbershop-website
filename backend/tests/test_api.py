"""Backend API tests for Lindqvist & Söner barbershop landing page."""
import os
import requests
import pytest

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://elite-blade-house.preview.emergentagent.com').rstrip('/')
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root endpoint
def test_root(session):
    r = session.get(f"{API}/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert isinstance(data["message"], str)


# Services endpoint
def test_services_list(session):
    r = session.get(f"{API}/services")
    assert r.status_code == 200
    data = r.json()
    services = data.get("services", data) if isinstance(data, dict) else data
    assert isinstance(services, list)
    assert len(services) == 6
    for s in services:
        assert "name" in s and "price" in s and "duration" in s and "description" in s


# Bookings CRUD
@pytest.fixture(scope="module")
def created_booking(session):
    payload = {
        "name": "TEST_John Doe",
        "phone": "+46701234567",
        "service": "Haircut",
        "date": "2026-12-15",
        "time": "14:30",
        "notes": "TEST booking - please ignore",
    }
    r = session.post(f"{API}/bookings", json=payload)
    assert r.status_code == 200, f"Create booking failed: {r.text}"
    data = r.json()
    assert "id" in data
    assert "created_at" in data
    assert data["name"] == payload["name"]
    assert data["phone"] == payload["phone"]
    assert data["service"] == payload["service"]
    return data


def test_create_booking_valid(created_booking):
    assert created_booking["id"]
    assert created_booking["status"] == "pending"


def test_list_bookings_contains_created(session, created_booking):
    r = session.get(f"{API}/bookings")
    assert r.status_code == 200
    items = r.json()
    assert isinstance(items, list)
    ids = [it["id"] for it in items]
    assert created_booking["id"] in ids
    # Ensure _id is excluded
    for it in items:
        assert "_id" not in it


def test_get_booking_by_id(session, created_booking):
    bid = created_booking["id"]
    r = session.get(f"{API}/bookings/{bid}")
    assert r.status_code == 200
    data = r.json()
    assert data["id"] == bid
    assert "_id" not in data


def test_get_booking_unknown_404(session):
    r = session.get(f"{API}/bookings/nonexistent-id-12345")
    assert r.status_code == 404


def test_create_booking_missing_fields(session):
    r = session.post(f"{API}/bookings", json={"name": "x"})
    assert r.status_code == 422


# Contact endpoint
def test_create_contact(session):
    payload = {
        "name": "TEST_Jane",
        "email": "test@example.com",
        "message": "TEST message - please ignore",
    }
    r = session.post(f"{API}/contact", json=payload)
    assert r.status_code == 200
    data = r.json()
    assert data["name"] == payload["name"]
    assert data["email"] == payload["email"]
    assert "id" in data
    assert "created_at" in data
