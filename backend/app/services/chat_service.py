import json
from typing import List, Optional
from datetime import datetime
from app.config import CHAT_HISTORY_DIR
from app.models.chat import ChatSession, Message, UserRoleplay
from app.services.ai_service import generate_response
from app.services.character_service import get_character, increment_chat_count


def _session_path(session_id: str) -> str:
    return CHAT_HISTORY_DIR / f"{session_id}.json"


def _load_session(session_id: str) -> Optional[ChatSession]:
    path = _session_path(session_id)
    if not path.exists():
        return None
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)
        data.setdefault("user_roleplay", None)
        return ChatSession(**data)


def _save_session(session: ChatSession):
    path = _session_path(session.id)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(session.model_dump(), f, indent=2, ensure_ascii=False)


def get_all_sessions() -> List[dict]:
    sessions = []
    for path in CHAT_HISTORY_DIR.glob("*.json"):
        try:
            with open(path, "r", encoding="utf-8") as f:
                data = json.load(f)
                sessions.append({
                    "id": data["id"],
                    "character_id": data["character_id"],
                    "title": data["title"],
                    "created_at": data["created_at"],
                    "updated_at": data["updated_at"],
                    "message_count": len(data.get("messages", [])),
                    "user_roleplay": data.get("user_roleplay"),
                })
        except Exception:
            continue
    sessions.sort(key=lambda x: x["updated_at"], reverse=True)
    return sessions


def get_session(session_id: str) -> Optional[dict]:
    session = _load_session(session_id)
    return session.model_dump() if session else None


def delete_session(session_id: str) -> bool:
    path = _session_path(session_id)
    if path.exists():
        path.unlink()
        return True
    return False


async def send_message(
    character_id: str,
    user_message: str,
    session_id: Optional[str] = None,
    user_roleplay: Optional[dict] = None,
) -> dict:
    character = get_character(character_id)
    if not character:
        raise ValueError(f"Character {character_id} not found")

    if session_id:
        session = _load_session(session_id)
        if not session or session.character_id != character_id:
            session = ChatSession(character_id=character_id, title=character["name"])
    else:
        session = ChatSession(character_id=character_id, title=character["name"])

    if user_roleplay and not session.user_roleplay:
        session.user_roleplay = UserRoleplay(**user_roleplay)

    if not session.messages and character.get("greeting"):
        session.messages.append(Message(
            role="assistant",
            content=character["greeting"],
        ))

    user_msg = Message(role="user", content=user_message)
    session.messages.append(user_msg)

    chat_history = [{"role": m.role, "content": m.content} for m in session.messages]

    rp_data = session.user_roleplay.model_dump() if session.user_roleplay else None

    assistant_content = await generate_response(character, chat_history, user_message, rp_data)

    assistant_msg = Message(role="assistant", content=assistant_content)
    session.messages.append(assistant_msg)

    session.updated_at = datetime.utcnow().isoformat()
    _save_session(session)

    increment_chat_count(character_id)

    return {
        "session_id": session.id,
        "assistant_message": assistant_msg.model_dump(),
    }
