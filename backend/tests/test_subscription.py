from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_subscription_plans_are_available():
    response = client.get("/api/subscription/plans")
    assert response.status_code == 200
    payload = response.json()
    assert len(payload["plans"]) == 2
    assert payload["plans"][1]["name"] == "Full Access"
    assert payload["plans"][1]["price"] == "16,10/month"


def test_subscription_checkout_completes_for_full_access():
    response = client.post(
        "/api/subscription/checkout",
        json={"plan": "Full Access"},
    )
    assert response.status_code == 200
    payload = response.json()
    assert payload["status"] == "success"
    assert payload["plan"] == "Full Access"
    assert payload["price"] == "16,10/month"


def test_subscription_endpoint_allows_frontend_origins():
    response = client.get(
        "/api/subscription/plans",
        headers={"origin": "http://localhost:3002"},
    )
    assert response.status_code == 200
    assert response.headers.get("access-control-allow-origin") == "http://localhost:3002"
