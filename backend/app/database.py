from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

print("🔥 MONGO_URI =", MONGO_URI)

if not MONGO_URI:
    raise Exception("❌ NO SE CARGÓ MONGO_URI")

client = MongoClient(MONGO_URI)
db = client["swiftsave"]
solicitudes_collection = db["casos"]
