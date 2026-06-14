from fastapi import APIRouter, HTTPException
from typing import Optional, List

from app.models.character import CharacterCreate, CharacterUpdate
from app.services import character_service

router = APIRouter(prefix="/api/characters", tags=["characters"])


@router.get("")
async def list_characters(
    category: Optional[str] = None,
    search: Optional[str] = None,
):
    return character_service.get_all_characters(category=category, search=search)


@router.get("/categories")
async def list_categories():
    return {"categories": character_service.get_categories()}


@router.get("/{character_id}")
async def get_character(character_id: str):
    char = character_service.get_character(character_id)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found")
    return char


@router.post("")
async def create_character(data: CharacterCreate):
    return character_service.create_character(data)


@router.put("/{character_id}")
async def update_character(character_id: str, data: CharacterUpdate):
    char = character_service.update_character(character_id, data)
    if not char:
        raise HTTPException(status_code=404, detail="Character not found")
    return char


@router.delete("/{character_id}")
async def delete_character(character_id: str):
    if not character_service.delete_character(character_id):
        raise HTTPException(status_code=404, detail="Character not found")
    return {"status": "deleted"}
