
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI
import httpx
import asyncio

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


# USER SERVICE ROUTE
@app.get("/users")
async def get_users():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{USER_SERVICE}/users")
        return response.json()


# ORDER SERVICE ROUTE
@app.get("/orders")
async def get_orders():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{ORDER_SERVICE}/orders")
        return response.json()


# NOTIFICATION SERVICE ROUTE
@app.get("/notifications")
async def get_notifications():
    async with httpx.AsyncClient() as client:
        response = await client.get(f"{NOTIFICATION_SERVICE}/notifications")
        return response.json()


# API GATEWAY HEALTH
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "api-gateway"
    }


# HELPER FUNCTION TO CHECK INDIVIDUAL SERVICES
# This is NOT an API endpoint. Notice there is no @app.get decorator.

async def check_service(client, service_name, service_url):
    try:
        response = await client.get(f"{service_url}/health")
        response.raise_for_status()

        data = response.json()

        if data.get("status") == "healthy":
            return {
                "service": service_name,
                "status": "Running"
            }

        return {
            "service": service_name,
            "status": "Stopped"
        }

    except (httpx.HTTPError, ValueError):
        return {
            "service": service_name,
            "status": "Stopped"
        }


# COMPLETE MICROSERVICE HEALTH MONITORING
@app.get("/services/health")
async def get_services_health():

    async with httpx.AsyncClient(timeout=3.0) as client:

        services = [
            {
                "service": "API Gateway",
                "status": "Running"
            }
        ]

        other_services = await asyncio.gather(
            check_service(client, "User Service", USER_SERVICE),
            check_service(client, "Order Service", ORDER_SERVICE),
            check_service(client, "Notification Service", NOTIFICATION_SERVICE)
        )

        services.extend(other_services)

    active_count = sum(
        1 for service in services
        if service["status"] == "Running"
    )

    return {
        "active_services": active_count,
        "total_services": len(services),
        "services": services
    }
