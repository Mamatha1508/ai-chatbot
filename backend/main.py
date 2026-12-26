from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app= FastAPI()
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    received_message:str
   

@app.post('/chat')
def chat(request : ChatRequest):
    print("request",request)
    return {
        "received_message":request.received_message,
        "reply":"This is test backend response"
    }

