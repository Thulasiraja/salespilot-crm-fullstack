from fastapi import APIRouter
from app.models.order_model import Order
from app.config.database import db
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import HTTPException

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)

@router.get("/")
def get_orders():

    orders = list(db.orders.find())

    for order in orders:
        order["_id"] = str(order["_id"])

    return {
        "orders": orders
    }

@router.get("/{order_id}")
def get_order(order_id: str):

    try:
        object_id = ObjectId(order_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Order ID"
        )

    order = db.orders.find_one({"_id": object_id})

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order Not Found"
        )

    order["_id"] = str(order["_id"])

    return order

@router.post("/")
def create_order(order: Order):

    result = db.orders.insert_one(
        order.model_dump()
    )

    return {
        "message": "Order Created Successfully",
        "id": str(result.inserted_id)
    }


@router.put("/{order_id}")
def update_order(order_id: str, order: Order):

    try:
        object_id = ObjectId(order_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Order ID"
        )

    result = db.orders.update_one(
        {"_id": object_id},
        {"$set": order.model_dump()}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Order Not Found"
        )

    return {
        "message": "Order Updated Successfully"
    }

@router.delete("/{order_id}")
def delete_order(order_id: str):

    try:
        object_id = ObjectId(order_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Order ID"
        )

    result = db.orders.delete_one({"_id": object_id})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Order Not Found"
        )

    return {
        "message": "Order Deleted Successfully"
    }