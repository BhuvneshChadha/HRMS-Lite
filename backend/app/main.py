from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine
from .models import Base
from .routers import employees, attendance

Base.metadata.create_all(bind=engine)

app = FastAPI(title="HRMS Lite API")
@app.get("/")
def root():
    return {"message": "HRMS Lite API is running"}


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(employees.router)
app.include_router(attendance.router)

