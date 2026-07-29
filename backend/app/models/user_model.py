from pydantic import BaseModel, EmailStr   
from typing import Literal

class User(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    role: Literal["admin", "member"] = "member"

class LoginUser(BaseModel):
    email: EmailStr
    password: str