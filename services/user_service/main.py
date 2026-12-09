
from fastapi import FastAPI
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(
    title="NEXUS User Service",
    description="User management microservice",
    version="1.0.0"
)
class User(BaseModel):
    name: str

users = [
    {"id": 1, "name": "Himanshi"},
    {"id": 2, "name": "Alex"}
]


@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "user-service"}


@app.get("/users")
def get_users():
    return {"users": users}


@app.get("/users/{user_id}")
def get_user(user_id: int):
    for user in users:
        if user["id"] == user_id:
            return user

    return {"error": "User not found"}

@app.post("/users")
def create_user(user: User):
    new_user = {
        "id": max((u["id"] for u in users), default=0) + 1,
        "name": user.name
    }

    users.append(new_user)

    return {
        "message": "User created successfully",
        "user": new_user
    }

@app.put("/users/{user_id}")
def update_user(user_id: int, user: User):
    for existing_user in users:
        if existing_user["id"] == user_id:
            existing_user["name"] = user.name

            return {
                "message": "User updated successfully",
                "user": existing_user
            }

    raise HTTPException(
        status_code=404,
        detail="User not found"
    )

@app.delete("/users/{user_id}")
def delete_user(user_id: int):
    for index, user in enumerate(users):
        if user["id"] == user_id:
            deleted_user = users.pop(index)

            return {
                "message": "User deleted successfully",
                "user": deleted_user
            }

    raise HTTPException(
        status_code=404,
        detail="User not found"
    )

