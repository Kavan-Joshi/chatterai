from fastapi import APIRouter, HTTPException
from typing import Optional

from app.models.chat import ChatRequest
from app.services import chat_service

router = APIRouter(prefix="/api/chat", tags=["chat"])


@router.get("/sessions")
async def list_sessions():
    return {"sessions": chat_service.get_all_sessions()}


@router.get("/sessions/{session_id}")
async def get_session(session_id: str):
    session = chat_service.get_session(session_id)
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")
    return session


@router.delete("/sessions/{session_id}")
async def delete_session(session_id: str):
    if not chat_service.delete_session(session_id):
        raise HTTPException(status_code=404, detail="Session not found")
    return {"status": "deleted"}


@router.post("")
async def send_message(request: ChatRequest):
    try:
        result = await chat_service.send_message(
            character_id=request.character_id,
            user_message=request.message,
            session_id=request.session_id,
            user_roleplay=request.user_roleplay.model_dump() if request.user_roleplay else None,
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
