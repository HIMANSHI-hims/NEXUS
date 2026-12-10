
from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import engine, SessionLocal, Base
from models import UserModel

app = FastAPI(
    title="NEXUS User Service",
    description="User management microservice",
    version="1.0.0"
)


# Create database tables when the application starts
@app.on_event("startup")
def create_tables():
    Base.metadata.create_all(bind=engine)


# Pydantic model for incoming user data
class User(BaseModel):
    name: str


# Database session dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# HEALTH CHECK
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "user-service"
    }


# READ ALL USERS
@app.get("/users")
def get_users(db: Session = Depends(get_db)):
    users = db.query(UserModel).all()

    return {
        "users": users
    }


# READ A SINGLE USER
@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
    user = db.query(UserModel).filter(
        UserModel.id == user_id
    ).first()

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return user


# CREATE A USER
@app.post("/users")
def create_user(user: User, db: Session = Depends(get_db)):
    new_user = UserModel(name=user.name)

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created successfully",
        "user": new_user
    }


# UPDATE A USER
@app.put("/users/{user_id}")
def update_user(
    user_id: int,
    user: User,
    db: Session = Depends(get_db)
):
    existing_user = db.query(UserModel).filter(
        UserModel.id == user_id
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    existing_user.name = user.name

    db.commit()
    db.refresh(existing_user)

    return {
        "message": "User updated successfully",
        "user": existing_user
    }


# DELETE A USER
@app.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    existing_user = db.query(UserModel).filter(
        UserModel.id == user_id
    ).first()

    if not existing_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    db.delete(existing_user)
    db.commit()

    return {
        "message": "User deleted successfully",
        "user": existing_user
    }
