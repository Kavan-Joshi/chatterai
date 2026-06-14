from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import uuid


class Message(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    role: str = Field(..., description="'user' or 'assistant'")
    content: str
    timestamp: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class UserRoleplay(BaseModel):
    name: str = Field(default="", description="User's character name in roleplay")
    role: str = Field(default="", description="User's role/title")
    relationship: str = Field(default="", description="Relationship to the AI character")
    personality: str = Field(default="", description="User's character personality notes")


class ChatSession(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    character_id: str
    title: str = Field(default="New Chat")
    messages: List[Message] = Field(default_factory=list)
    user_roleplay: Optional[UserRoleplay] = Field(default=None)
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())


class ChatRequest(BaseModel):
    character_id: str
    message: str
    session_id: Optional[str] = None
    user_roleplay: Optional[UserRoleplay] = None


class ChatResponse(BaseModel):
    session_id: str
    assistant_message: Message
