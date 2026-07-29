from fastapi import FastAPI

from app.routes.user_routes import router as user_router
from app.routes.customer_routes import router as customer_router
from app.routes import lead_routes
from app.routes import dashboard_routes
from app.routes import order_route
from app.routes import invoice_routes
from app.routes import report_routes
from fastapi.middleware.cors import CORSMiddleware


# Create FastAPI app
app = FastAPI(
    title="SalesPilot CRM API"
)

# Include Routers
app.include_router(user_router)
app.include_router(customer_router)
app.include_router(lead_routes.router)
app.include_router(dashboard_routes.router)
app.include_router(order_route.router)
app.include_router(invoice_routes.router)
app.include_router(report_routes.router)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",   # React (Vite)
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home API
@app.get("/")
def home():
    return {
        "message": "Welcome to SalesPilot CRM API"
    }   