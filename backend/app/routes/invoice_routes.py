from fastapi import APIRouter, HTTPException
from bson import ObjectId
from bson.errors import InvalidId
from app.models.invoice_model import Invoice
from app.config.database import db

router = APIRouter(
    prefix="/invoices",
    tags=["Invoices"]
)

@router.post("/")
def create_invoice(invoice: Invoice):

    last_invoice = db.invoices.find_one(
        {},
        sort=[("invoice_number", -1)]
    )

    if last_invoice:
        last_number = int(last_invoice["invoice_number"].split("-")[1])
        new_invoice_number = f"INV-{last_number + 1:04d}"
    else:
        new_invoice_number = "INV-0001"

    invoice_data = invoice.model_dump()
    invoice_data["invoice_number"] = new_invoice_number

    result = db.invoices.insert_one(invoice_data)

    return {
        "message": "Invoice Created Successfully",
        "invoice_number": new_invoice_number,
        "id": str(result.inserted_id)
    }
@router.get("/")
def get_invoices():

    invoices = list(db.invoices.find())

    for invoice in invoices:
        invoice["_id"] = str(invoice["_id"])

    return {
        "invoices": invoices
    }

@router.get("/{invoice_id}")
def get_invoice(invoice_id: str):

    try:
        object_id = ObjectId(invoice_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Invoice ID"
        )

    invoice = db.invoices.find_one({"_id": object_id})

    if not invoice:
        raise HTTPException(
            status_code=404,
            detail="Invoice Not Found"
        )

    invoice["_id"] = str(invoice["_id"])

    return invoice

@router.put("/{invoice_id}")
def update_invoice(invoice_id: str, invoice: Invoice):

    try:
        object_id = ObjectId(invoice_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Invoice ID"
        )

    old_invoice = db.invoices.find_one({"_id": object_id})

    if not old_invoice:
        raise HTTPException(
            status_code=404,
            detail="Invoice Not Found"
        )

    invoice_data = invoice.model_dump()

    # Preserve existing invoice number
    invoice_data["invoice_number"] = old_invoice["invoice_number"]

    result = db.invoices.update_one(
        {"_id": object_id},
        {"$set": invoice_data}
    )

    return {
        "message": "Invoice Updated Successfully"
    }

@router.delete("/{invoice_id}")
def delete_invoice(invoice_id: str):

    try:
        object_id = ObjectId(invoice_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Invoice ID"
        )

    result = db.invoices.delete_one({"_id": object_id})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Invoice Not Found"
        )

    return {
        "message": "Invoice Deleted Successfully"
    }