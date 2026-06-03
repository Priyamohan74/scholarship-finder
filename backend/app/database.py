from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

client = MongoClient(os.getenv('MONGO_URI'))
db = client['scholarship_db']

users_col        = db['users']
scholarships_col = db['scholarships']
applications_col = db['applications']
resumes_col      = db['resumes']
