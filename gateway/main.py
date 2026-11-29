from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
import httpx

app = FastAPI(
    title="NEXUS API Gateway",
    description="Central entry point for NEXUS microservices",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
USER_SERVICE = "http://host.docker.internal:8002"
ORDER_SERVICE = "http://host.docker.internal:8003"
NOTIFICATION_SERVICE = "http://host.docker.internal:8004"


@app.get("/users")
async def get_users():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{USER_SERVICE}/users")
        return response.json()


@app.get("/orders")
async def get_orders():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{ORDER_SERVICE}/orders")
        return response.json()


@app.get("/notifications")
async def get_notifications():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{NOTIFICATION_SERVICE}/notifications")
        return response.json()


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "api-gateway"}
