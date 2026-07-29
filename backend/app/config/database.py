from dotenv import load_dotenv
from pymongo import MongoClient
import certifi
import os

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME")

client = MongoClient(
    MONGODB_URL,
    tlsCAFile=certifi.where()
)


db = client[DATABASE_NAME]  