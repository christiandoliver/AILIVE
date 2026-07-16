from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(title="AILIVE API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origin_regex=r"http://(localhost|127\.0\.0\.1):300[0-9]",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class CheckoutRequest(BaseModel):
    plan: str
    email: str | None = None


SUBSCRIPTION_PLANS = [
    {
        "name": "Public Access",
        "price": "Free",
        "description": "Browse the public experience with limited features.",
        "featured": False,
    },
    {
        "name": "Full Access",
        "price": "$9.99/month",
        "description": "Unlock the complete app experience with premium features.",
        "featured": True,
    },
]


@app.get("/health")
def healthcheck() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/subscription/plans")
def get_subscription_plans() -> dict[str, list[dict[str, object]]]:
    return {"plans": SUBSCRIPTION_PLANS}


@app.post("/api/subscription/checkout")
def checkout_subscription(payload: CheckoutRequest) -> dict[str, object]:
    if payload.plan.lower() != "full access":
        return {
            "status": "error",
            "message": "Only the Full Access plan can be activated.",
        }

    return {
        "status": "success",
        "message": "Subscription activated successfully.",
        "plan": "Full Access",
        "price": "$9.99/month",
        "email": payload.email or "customer@example.com",
        "access": "premium",
    }


@app.get("/api/subscription/status")
def get_subscription_status() -> dict[str, object]:
    return {
        "status": "active",
        "plan": "Full Access",
        "renewal": "Monthly",
    }
