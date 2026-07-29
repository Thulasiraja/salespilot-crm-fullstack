from pydantic import BaseModel
from datetime import datetime

class Invoice(BaseModel):
    order_id: str
    customer_name: str
    total_amount: float
    payment_status: str = "Pending"
    invoice_date: datetime = datetime.now()