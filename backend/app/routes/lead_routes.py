from fastapi import APIRouter, HTTPException
from app.models.lead_model import Lead
from app.config.database import db
from bson import ObjectId
from bson.errors import InvalidId
from fastapi import Query


router = APIRouter(
    prefix="/leads",
    tags=["Leads"]
)

@router.post("/")
def create_lead(lead: Lead):

    result = db.leads.insert_one(
        lead.model_dump()
    )

    return {
        "message": "Lead Created Successfully",
        "id": str(result.inserted_id)
    }

@router.get("/")
def get_leads():

    leads = list(db.leads.find())

    for lead in leads:
        lead["_id"] = str(lead["_id"])

    return {
        "leads": leads
    }

@router.get("/{lead_id}")
def get_lead(lead_id: str):

    try:
        object_id = ObjectId(lead_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Lead ID"
        )

    lead = db.leads.find_one({"_id": object_id})

    if not lead:
        raise HTTPException(
            status_code=404,
            detail="Lead Not Found"
        )

    lead["_id"] = str(lead["_id"])

    return lead

@router.put("/{lead_id}")
def update_lead(lead_id: str, lead: Lead):

    try:
        object_id = ObjectId(lead_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Lead ID"
        )

    result = db.leads.update_one(
        {"_id": object_id},
        {"$set": lead.model_dump()}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Lead Not Found"
        )

    return {
        "message": "Lead Updated Successfully"
    }
@router.delete("/{lead_id}")
def delete_lead(lead_id: str):

    try:
        object_id = ObjectId(lead_id)
    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid Lead ID"
        )

    result = db.leads.delete_one({"_id": object_id})

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Lead Not Found"
        )

    return {
        "message": "Lead Deleted Successfully"
    }

@router.get("/search/")
def search_leads(name: str = Query(...)):

    leads = list(
        db.leads.find({
            "name": {
                "$regex": name,
                "$options": "i"
            }
        })
    )

    for lead in leads:
        lead["_id"] = str(lead["_id"])

    return {
        "leads": leads
    }

@router.get("/status/{status}")
def lead_status(status: str):

    leads = list(
        db.leads.find({
            "status": status
        })
    )

    for lead in leads:
        lead["_id"] = str(lead["_id"])

    return {
        "leads": leads
    }   