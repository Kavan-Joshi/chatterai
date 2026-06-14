from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime
import uuid


class Personality(BaseModel):
    traits: List[str] = Field(default_factory=list, description="Personality traits like friendly, sarcastic, wise")
    speaking_style: str = Field(default="", description="How the character speaks")
    likes: List[str] = Field(default_factory=list)
    dislikes: List[str] = Field(default_factory=list)


class Character(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    tagline: str = Field(default="", description="Short one-line description")
    description: str = Field(default="", description="Detailed character description/backstory")
    avatar: str = Field(default="🤖", description="Emoji fallback for avatar")
    avatar_url: str = Field(default="", description="URL for character portrait image")
    category: str = Field(default="General", description="Category like Fantasy, Sci-Fi, Helper, etc.")
    personality: Personality = Field(default_factory=Personality)
    greeting: str = Field(default="Hey there! How can I help you today?")
    scenario: str = Field(default="", description="Opening scenario/context for conversation")
    example_dialogue: List[dict] = Field(default_factory=list, description="Example exchanges [{'user': '...', 'character': '...'}]")
    is_public: bool = Field(default=True)
    created_by: str = Field(default="system")
    created_at: str = Field(default_factory=lambda: datetime.utcnow().isoformat())
    chat_count: int = Field(default=0)


class CharacterCreate(BaseModel):
    name: str
    tagline: str = ""
    description: str = ""
    avatar: str = "🤖"
    avatar_url: str = ""
    category: str = "General"
    personality: Personality = Field(default_factory=Personality)
    greeting: str = "Hey there! How can I help you today?"
    scenario: str = ""
    example_dialogue: List[dict] = Field(default_factory=list)
    is_public: bool = True


class CharacterUpdate(BaseModel):
    name: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    avatar: Optional[str] = None
    avatar_url: Optional[str] = None
    category: Optional[str] = None
    personality: Optional[Personality] = None
    greeting: Optional[str] = None
    scenario: Optional[str] = None
    example_dialogue: Optional[List[dict]] = None
    is_public: Optional[bool] = None
