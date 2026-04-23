from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

try:
    from .database import Base, SessionLocal, engine
    from .email_services import send_email
    from .models import Client
except ImportError:
    from database import Base, SessionLocal, engine
    from email_services import send_email
    from models import Client

app = FastAPI()

# Create DB tables
Base.metadata.create_all(bind=engine)

# Enable CORS (frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ✅ Request schema (IMPORTANT FIX)
class ClientData(BaseModel):
    name: str
    email: str
    phone: str | None = ""
    instagram: str | None = ""
    service: str | None = ""
    goal: str | None = ""

# ✅ Home route
@app.get("/")
def home():
    return {"message": "Backend running 🚀"}

# ✅ Submit form
@app.post("/submit")
def submit(data: ClientData):
    db = SessionLocal()

    try:
        # ✅ Validation
        if not data.name or not data.email:
            return {"error": "Name and Email are required"}

        # ✅ Save to DB
        client = Client(
            name=data.name,
            email=data.email,
            phone=data.phone,
            instagram=data.instagram,
            service=data.service,
            goal=data.goal,
        )

        db.add(client)
        db.commit()
        db.refresh(client)

        # ✅ Send Email (safe)
        try:
            email_result = send_email(data.dict())
        except Exception as e:
            email_result = f"Email failed: {str(e)}"

        return {
            "message": "Client saved successfully",
            "client_id": client.id,
            "email_status": email_result,
        }

    except Exception as e:
        return {"error": str(e)}

    finally:
        db.close()

# ✅ View all clients (VERY IMPORTANT FOR YOU)
@app.get("/clients")
def get_clients():
    db = SessionLocal()
    try:
        clients = db.query(Client).all()
        return clients
    finally:
        db.close()