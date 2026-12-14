
from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from database import engine, SessionLocal, Base
from models import OrderModel

app = FastAPI(
    title="NEXUS Order Service",
    description="Order management microservice",
    version="1.0.0"
)


# CREATE DATABASE TABLES
@app.on_event("startup")
def create_tables():
    Base.metadata.create_all(bind=engine)


# PYDANTIC MODEL
class Order(BaseModel):
    user_id: int
    product: str
    amount: int


# DATABASE SESSION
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
        "service": "order-service"
    }


# READ ALL ORDERS
@app.get("/orders")
def get_orders(db: Session = Depends(get_db)):
    orders = db.query(OrderModel).all()

    return {"orders": orders}


# READ SINGLE ORDER
@app.get("/orders/{order_id}")
def get_order(order_id: int, db: Session = Depends(get_db)):

    order = db.query(OrderModel).filter(
        OrderModel.order_id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    return order


# CREATE ORDER
@app.post("/orders")
def create_order(order: Order, db: Session = Depends(get_db)):

    new_order = OrderModel(
        user_id=order.user_id,
        product=order.product,
        amount=order.amount
    )

    db.add(new_order)
    db.commit()
    db.refresh(new_order)

    return {
        "message": "Order created successfully",
        "order": new_order
    }


# UPDATE ORDER
@app.put("/orders/{order_id}")
def update_order(
    order_id: int,
    order: Order,
    db: Session = Depends(get_db)
):

    existing_order = db.query(OrderModel).filter(
        OrderModel.order_id == order_id
    ).first()

    if not existing_order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    existing_order.user_id = order.user_id
    existing_order.product = order.product
    existing_order.amount = order.amount

    db.commit()
    db.refresh(existing_order)

    return {
        "message": "Order updated successfully",
        "order": existing_order
    }


# DELETE ORDER
@app.delete("/orders/{order_id}")
def delete_order(order_id: int, db: Session = Depends(get_db)):

    existing_order = db.query(OrderModel).filter(
        OrderModel.order_id == order_id
    ).first()

    if not existing_order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    db.delete(existing_order)
    db.commit()

    return {
        "message": "Order deleted successfully",
        "order": existing_order
    }
