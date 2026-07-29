from fastapi import APIRouter, HTTPException, Query, Depends
from app.utils.auth import get_current_user, admin_only

from fastapi import APIRouter
from app.models.customer_model import Customer
from app.config.database import db
from bson import ObjectId
from fastapi import APIRouter, HTTPException
from fastapi import Query

router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)


# -----------------------------
# Create Customer
# -----------------------------
@router.post("/")
def create_customer(
    customer: Customer,
    user=Depends(admin_only)
):
    customer_dict = customer.model_dump()

    result = db.customers.insert_one(customer_dict)

    return {
        "message": "Customer Created Successfully",
        "id": str(result.inserted_id)
    }


# -----------------------------
# Get All Customers
# -----------------------------
@router.get("/")
def get_all_customers(
    user=Depends(get_current_user)
):

    customers = list(db.customers.find())

    for customer in customers:
        customer["_id"] = str(customer["_id"])

    return {
        "customers": customers
    }
# -----------------------------
# Get Customer By ID
# -----------------------------
@router.get("/{customer_id}")
def get_customer(
    customer_id: str,
    user=Depends(get_current_user)
):
    customer = db.customers.find_one(
        {"_id": ObjectId(customer_id)}
    )

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer Not Found"
        )

    customer["_id"] = str(customer["_id"])

    return customer

@router.get("/search/")
def search_customers(
    name: str = Query(...),
    user=Depends(get_current_user)
):

    customers = list(
        db.customers.find({
            "name": {
                "$regex": name,
                "$options": "i"
            }
        })
    )

    for customer in customers:
        customer["_id"] = str(customer["_id"])

    return {
        "customers": customers
    }

# -----------------------------
# Delete Customer
# -----------------------------
@router.delete("/{customer_id}")
def delete_customer(
    customer_id: str,
    user=Depends(admin_only)
):

    result = db.customers.delete_one(
        {"_id": ObjectId(customer_id)}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Customer Not Found"
        )

    return {
        "message": "Customer Deleted Successfully"
    }

# -----------------------------
# Update Customer
# -----------------------------
@router.put("/{customer_id}")
def update_customer(
    customer_id: str,
    customer: Customer,
    user=Depends(admin_only)
):

    result = db.customers.update_one(
        {"_id": ObjectId(customer_id)},
        {
            "$set": customer.model_dump()
        }
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Customer Not Found"
        )

    return {
        "message": "Customer Updated Successfully"
    }