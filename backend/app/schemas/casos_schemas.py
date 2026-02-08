from pydantic import BaseModel, EmailStr
from datetime import datetime

class CasoCreate(BaseModel):
    _id: str
    cliente: str
    documento: float
    email: EmailStr
    monto_inicial: float
    estado: str
    fecha_creacion: datetime

class UpdateStateRequest(BaseModel):
    id: str
    nuevo_estado: str

class Config:
    from_attributes = True
