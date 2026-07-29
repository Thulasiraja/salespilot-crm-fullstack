from fastapi import APIRouter
from app.config.database import db

router = APIRouter(
    prefix="/reports",
    tags=["Reports"]
)

@router.get("/summary")
def summary():

    return {
        "customers": db.customers.count_documents({}),
        "leads": db.leads.count_documents({}),
        "orders": db.orders.count_documents({}),
        "invoices": db.invoices.count_documents({})
    }

@router.get("/revenue")
def revenue():

    invoices = list(db.invoices.find())

    total = 0

    for invoice in invoices:
        total += invoice["total_amount"]

    return {
        "total_revenue": total
    }

@router.get("/payments")
def payments():

    paid = db.invoices.count_documents({
        "payment_status": "Paid"
    })

    pending = db.invoices.count_documents({
        "payment_status": "Pending"
    })

    return {
        "paid": paid,
        "pending": pending
    }