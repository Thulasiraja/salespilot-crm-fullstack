from fastapi import APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.models.user_model import User, LoginUser
from app.config.database import db
from app.utils.password import hash_password, verify_password
from app.utils.jwt_handler import (
    create_access_token,
    verify_access_token
)

router = APIRouter()
security = HTTPBearer()


# -----------------------------
# Register API
# -----------------------------
@router.post("/register")
def register(user: User):

    # Check if email already exists
    existing_user = db.users.find_one(
        {
            "email": user.email
        }
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Convert Pydantic model to dictionary
    user_dict = user.model_dump()

    # Hash the password before storing
    user_dict["password"] = hash_password(user.password)

    # Insert user into MongoDB
    result = db.users.insert_one(user_dict)

    # Return success response
    return {
        "message": "User Registered Successfully",
        "id": str(result.inserted_id)
    }


# -----------------------------
# Login API
# -----------------------------
@router.post("/login")
def login(user: LoginUser):

    # Find user by email
    db_user = db.users.find_one(
        {
            "email": user.email
        }
    )

    # User not found
    if not db_user:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email or Password"
        )

    # Verify password
    if not verify_password(
        user.password,
        db_user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid Email or Password"
        )

    # Generate JWT Token
    token = create_access_token(
        {
            "email": db_user["email"],
            "full_name": db_user["full_name"],
            "role": db_user.get("role", "member")
            
        }
    )

    return {
    "message": "Login Successful",
    "access_token": token,
    "token_type": "Bearer",
    "role": db_user.get("role", "member"),
    "full_name": db_user["full_name"]
}

# -----------------------------
# Profile API
# -----------------------------
@router.get("/profile")
def profile(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    # Get token from request
    token = credentials.credentials

    # Verify JWT Token
    payload = verify_access_token(token)

    if payload is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid or Expired Token"
        )

    # Find user in database
    user = db.users.find_one(
        {
            "email": payload["email"]
        },
        {
            "_id": 0,
            "password": 0
        }
    )

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "message": "Profile Fetched Successfully",
        "user": user
    }


@router.post("/create-admin")
def create_admin():

    existing = db.users.find_one(
        {
            "email": "admin@gmail.com"
        }
    )

    if existing:
        return {
            "message": "Admin already exists"
        }

    admin = {
        "full_name": "Admin",
        "email": "admin@gmail.com",
        "password": hash_password("admin123"),
        "role": "admin"
    }

    result = db.users.insert_one(admin)

    return {
        "message": "Admin Created Successfully",
        "id": str(result.inserted_id)
    }