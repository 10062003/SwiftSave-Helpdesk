from app.repositories.caso_repository import CasoRepository

class CasoService:

    @staticmethod
    def crear(data: dict):
        return CasoRepository.crear(data)

    @staticmethod
    def listar():
        return CasoRepository.listar()
    
    @staticmethod
    def update_state(_id: str, nuevo_estado: str):
        return CasoRepository.update_state(_id, nuevo_estado)
    
    @staticmethod
    def eliminar(_id: str):
        """Eliminar un caso"""
        return CasoRepository.eliminar(_id)