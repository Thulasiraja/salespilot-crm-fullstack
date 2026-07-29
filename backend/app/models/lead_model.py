from pydantic import BaseModel, EmailStr
from typing import Optional

class Lead(BaseModel):
    name: str
    email: EmailStr
    phone: str
    company: Optional[str] = None
    source: str
    status: str = "New"