from app.database import solicitudes_collection
from bson import ObjectId

class CasoRepository:

    @staticmethod
    def crear(data: dict):
        result = solicitudes_collection.insert_one(data)
        data["_id"] = str(result.inserted_id)
        return data

    @staticmethod
    def listar():
        casos = []
        for caso in solicitudes_collection.find():
            caso["_id"] = str(caso["_id"])
            casos.append(caso)
        return casos
    
    @staticmethod
    def update_state(_id: str, nuevo_estado: str):
        result = solicitudes_collection.update_one(
            {"_id": ObjectId(_id)},
            {"$set": {"estado": nuevo_estado}}
        )
        if result.modified_count and result.modified_count > 0:
            caso = solicitudes_collection.find_one({"_id": ObjectId(_id)})
            if caso:
                caso["_id"] = str(caso["_id"])
                return caso
        return {"matched_count": result.matched_count, "modified_count": result.modified_count}
    
    @staticmethod
    def eliminar(_id: str):
        """Eliminar un caso por su ID"""
        result = solicitudes_collection.delete_one({"_id": ObjectId(_id)})
        return result.deleted_count > 0