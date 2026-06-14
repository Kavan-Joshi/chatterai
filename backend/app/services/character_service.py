import json
from typing import List, Optional
from app.config import CHARACTERS_FILE
from app.models.character import Character, CharacterCreate, CharacterUpdate


def _load_characters() -> List[dict]:
    if not CHARACTERS_FILE.exists():
        return []
    with open(CHARACTERS_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def _save_characters(characters: List[dict]):
    with open(CHARACTERS_FILE, "w", encoding="utf-8") as f:
        json.dump(characters, f, indent=2, ensure_ascii=False)


def get_all_characters(
    category: Optional[str] = None,
    search: Optional[str] = None,
) -> List[dict]:
    characters = _load_characters()
    if category and category != "All":
        characters = [c for c in characters if c.get("category") == category]
    if search:
        search_lower = search.lower()
        characters = [
            c for c in characters
            if search_lower in c.get("name", "").lower()
            or search_lower in c.get("tagline", "").lower()
            or search_lower in c.get("description", "").lower()
        ]
    return [c for c in characters if c.get("is_public", True)]


def get_character(character_id: str) -> Optional[dict]:
    characters = _load_characters()
    for c in characters:
        if c["id"] == character_id:
            return c
    return None


def get_categories() -> List[str]:
    characters = _load_characters()
    cats = set()
    for c in characters:
        if c.get("is_public", True) and c.get("category"):
            cats.add(c["category"])
    return sorted(cats)


def create_character(data: CharacterCreate) -> dict:
    characters = _load_characters()
    character = Character(**data.model_dump())
    char_dict = character.model_dump()
    characters.append(char_dict)
    _save_characters(characters)
    return char_dict


def update_character(character_id: str, data: CharacterUpdate) -> Optional[dict]:
    characters = _load_characters()
    for i, c in enumerate(characters):
        if c["id"] == character_id:
            update_data = data.model_dump(exclude_unset=True)
            characters[i].update(update_data)
            _save_characters(characters)
            return characters[i]
    return None


def delete_character(character_id: str) -> bool:
    characters = _load_characters()
    new_chars = [c for c in characters if c["id"] != character_id]
    if len(new_chars) == len(characters):
        return False
    _save_characters(new_chars)
    return True


def increment_chat_count(character_id: str):
    characters = _load_characters()
    for c in characters:
        if c["id"] == character_id:
            c["chat_count"] = c.get("chat_count", 0) + 1
            _save_characters(characters)
            return
