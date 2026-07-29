from fastapi import APIRouter
from app.config.database import db

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/")
def dashboard():

    total_customers = db.customers.count_documents({})
    total_leads = db.leads.count_documents({})
    total_orders = db.orders.count_documents({})
    total_invoices = db.invoices.count_documents({})
    active_users = db.users.count_documents({})

    new_leads = db.leads.count_documents({
        "status": "New"
    })

    qualified_leads = db.leads.count_documents({
        "status": "Qualified"
    })

    converted_leads = db.leads.count_documents({
        "status": "Converted"
    })

    return {
        "total_customers": total_customers,
        "total_leads": total_leads,
        "total_orders": total_orders,
        "total_invoices": total_invoices,
        "active_users": active_users,
        "new_leads": new_leads,
        "qualified_leads": qualified_leads,
        "converted_leads": converted_leads
    }


@router.get("/recent-customers")
def recent_customers():

    customers = list(
        db.customers.find().sort("_id", -1).limit(5)
    )

    for customer in customers:
        customer["_id"] = str(customer["_id"])

    return {
        "recent_customers": customers
    }


@router.get("/recent-leads")
def recent_leads():

    leads = list(
        db.leads.find().sort("_id", -1).limit(5)
    )

    for lead in leads:
        lead["_id"] = str(lead["_id"])

    return {
        "recent_leads": leads
    }


@router.get("/recent-orders")
def recent_orders():

    orders = list(
        db.orders.find().sort("_id", -1).limit(5)
    )

    for order in orders:
        order["_id"] = str(order["_id"])

    return {
        "recent_orders": orders
    }


@router.get("/recent-invoices")
def recent_invoices():

    invoices = list(
        db.invoices.find().sort("_id", -1).limit(5)
    )

    for invoice in invoices:
        invoice["_id"] = str(invoice["_id"])

    return {
        "recent_invoices": invoices
    }