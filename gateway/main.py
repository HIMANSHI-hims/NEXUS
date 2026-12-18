
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import httpx
import asyncio

app = FastAPI(
    title="NEXUS API Gateway",
    description="Central entry point for NEXUS microservices",
    version="1.0.0"
)

# CORS CONFIGURATION
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MICROSERVICE URLS
USER_SERVICE = "http://host.docker.internal:8002"
ORDER_SERVICE = "http://host.docker.internal:8003"
NOTIFICATION_SERVICE = "http://host.docker.internal:8004"


# PYDANTIC MODEL

class User(BaseModel):
    name: str
    email: str


class AdminOrder(BaseModel):
    name: str
    email: str
    product: str
    amount: int



# HELPER FUNCTION: FORWARD REQUESTS
async def forward_request(method, url, **kwargs):
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.request(
                method,
                url,
                **kwargs
            )

            response.raise_for_status()
            return response.json()

    except httpx.HTTPStatusError as exc:
        raise HTTPException(
            status_code=exc.response.status_code,
            detail=exc.response.text
        )

    except httpx.RequestError:
        raise HTTPException(
            status_code=503,
            detail="The requested microservice is unavailable"
        )


# ==============================
# USER SERVICE ROUTES
# ==============================

# READ ALL USERS
@app.get("/users")
async def get_users():
    return await forward_request(
        "GET",
        f"{USER_SERVICE}/users"
    )


# READ SINGLE USER
@app.get("/users/{user_id}")
async def get_user(user_id: int):
    return await forward_request(
        "GET",
        f"{USER_SERVICE}/users/{user_id}"
    )


# CREATE USER
@app.post("/users")
async def create_user(user: User):
    return await forward_request(
        "POST",
        f"{USER_SERVICE}/users",
        json=user.model_dump()
    )


# UPDATE USER
@app.put("/users/{user_id}")
async def update_user(user_id: int, user: User):
    return await forward_request(
        "PUT",
        f"{USER_SERVICE}/users/{user_id}",
        json=user.model_dump()
    )


# DELETE USER
@app.delete("/users/{user_id}")
async def delete_user(user_id: int):
    return await forward_request(
        "DELETE",
        f"{USER_SERVICE}/users/{user_id}"
    )


# ==============================
# ORDER SERVICE ROUTES
# ==============================

@app.get("/orders")
async def get_orders():
    return await forward_request(
        "GET",
        f"{ORDER_SERVICE}/orders"
    )

@app.post("/admin/orders")
async def create_admin_order(order: AdminOrder):

    # STEP 1: Check whether the customer already exists
    try:
        user = await forward_request(
            "GET",
            f"{USER_SERVICE}/users/by-email/{order.email}"
        )

    except HTTPException as exc:

        if exc.status_code != 404:
            raise

        # STEP 2: Register a new customer if not found
        user_response = await forward_request(
            "POST",
            f"{USER_SERVICE}/users",
            json={
                "name": order.name,
                "email": order.email
            }
        )

        user = user_response["user"]

    # STEP 3: Extract the customer ID
    user_id = user["id"]

    # STEP 4: Create the order using the customer ID
    order_response = await forward_request(
        "POST",
        f"{ORDER_SERVICE}/orders",
        json={
            "user_id": user_id,
            "product": order.product,
            "amount": order.amount
        }
    )

    # STEP 5: Return the complete result
    return {
        "message": "Order created successfully",
        "customer": user,
        "order": order_response
    }


# ==============================
# NOTIFICATION SERVICE ROUTES
# ==============================

@app.get("/notifications")
async def get_notifications():
    return await forward_request(
        "GET",
        f"{NOTIFICATION_SERVICE}/notifications"
    )


# ==============================
# API GATEWAY HEALTH
# ==============================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "api-gateway"
    }


# ==============================
# INDIVIDUAL SERVICE HEALTH CHECK
# ==============================

async def check_service(client, service_name, service_url):
    try:
        response = await client.get(
            f"{service_url}/health"
        )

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


# ==============================
# COMPLETE MICROSERVICE MONITORING
# ==============================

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
