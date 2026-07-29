from pydantic import BaseModel, EmailStr
from typing import Optional

class Customer(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    address: Optional[str] = None