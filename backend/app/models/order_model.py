from pydantic import BaseModel
from datetime import datetime

class Order(BaseModel):
    customer_name: str
    lead_id: str
    product_name: str
    quantity: int
    price: float
    total_amount: float
    order_status: str = "Pending"
    order_date: datetime = datetime.now()