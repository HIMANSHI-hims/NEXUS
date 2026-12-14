from sqlalchemy import Column, Integer, String
from database import Base


class OrderModel(Base):

    __tablename__ = "orders"

    order_id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, nullable=False)
    product = Column(String, nullable=False)
    amount = Column(Integer, nullable=False)