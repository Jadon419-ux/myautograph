from datetime import datetime

from pydantic import BaseModel


class MessageCreate(BaseModel):
    recipient_id: int
    content: str


class MessageRead(BaseModel):
    id: int
    sender_id: int
    recipient_id: int
    content: str
    created_at: datetime
    read_at: datetime | None


class ConversationRead(BaseModel):
    other_user_id: int
    other_user_name: str
    other_user_avatar_url: str | None
    last_message: str
    last_message_at: datetime
    unread_count: int


class UnreadCount(BaseModel):
    unread_count: int
