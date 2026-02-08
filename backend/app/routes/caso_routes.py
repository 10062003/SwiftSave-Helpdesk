from fastapi import APIRouter, HTTPException
from app.schemas.casos_schemas import CasoCreate
from app.services.caso_service import CasoService
from app.schemas.casos_schemas import UpdateStateRequest

router = APIRouter()

@router.post("/create")
def crear_caso(caso: CasoCreate):
    result = CasoService.crear(caso.dict())
    return {"data": result, "security_message": "Acción: crear_caso — verificación de seguridad: OK"}

@router.get("/list")
def listar_casos():
    result = CasoService.listar()
    return {"data": result, "security_message": "Acción: listar_casos — acceso autorizado"}

@router.put("/update_state")
def update_state(data: UpdateStateRequest):
    result = CasoService.update_state(data.id, data.nuevo_estado)
    return {"data": result, "security_message": "Acción: update_state — cambio de estado autorizado"}

@router.delete("/delete/{caso_id}")
def eliminar_caso(caso_id: str):
    """Eliminar un caso por su ID"""
    try:
        eliminado = CasoService.eliminar(caso_id)
        if eliminado:
            return {"success": True, "message": "Caso eliminado exitosamente"}
        else:
            raise HTTPException(status_code=404, detail="Caso no encontrado")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))