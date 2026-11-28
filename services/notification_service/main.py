from fastapi import FastAPI

app = FastAPI(
    title="NEXUS Notification Service",
    description="Notification management microservice",
    version="1.0.0"
)

notifications = []


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "notification-service"
    }


@app.post("/notify/{order_id}")
def send_notification(order_id: int):
    notification = {
        "order_id": order_id,
        "message": f"Your order #{order_id} has been placed successfully!",
        "status": "sent"
    }

    notifications.append(notification)

    return notification


@app.get("/notifications")
def get_notifications():
    return {"notifications": notifications}