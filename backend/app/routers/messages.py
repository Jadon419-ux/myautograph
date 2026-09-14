from datetime import datetime

from fastapi import APIRouter, Depends, HTTPException
from sqlmodel import Session, and_, or_, select

from app.database import get_session
from app.deps import get_current_user
from app.models.celebrity import CelebrityProfile
from app.models.message import DirectMessage
from app.models.social import CelebrityFollow
from app.models.user import RoleEnum, User
from app.schemas.message import ConversationRead, MessageCreate, MessageRead, UnreadCount

router = APIRouter(prefix="/messages", tags=["messages"])


def _has_existing_thread(session: Session, user_a_id: int, user_b_id: int) -> bool:
    return (
        session.exec(
            select(DirectMessage).where(
                or_(
                    and_(
                        DirectMessage.sender_id == user_a_id,
                        DirectMessage.recipient_id == user_b_id,
                    ),
                    and_(
                        DirectMessage.sender_id == user_b_id,
                        DirectMessage.recipient_id == user_a_id,
                    ),
                )
            )
        ).first()
        is not None
    )


@router.get("/conversations", response_model=list[ConversationRead])
def list_conversations(
    session: Session = Depends(get_session),
    user: User = Depends(get_current_user),
):
    messages = session.exec(
        select(DirectMessage)
        .where(or_(DirectMessage.sender_id == user.id, DirectMessage.recipient_id == user.id))
        .order_by(DirectMessage.created_at.desc())
    ).all()

    conversations: dict[int, dict] = {}
    for m in messages:
        other_id = m.recipient_id if m.sender_id == user.id else m.sender_id
        if other_id not in conversations:
            conversations[other_id] = {
                "last_message": m.content,
                "last_message_at": m.created_at,
                "unread_count": 0,
            }
        if m.recipient_id == user.id and m.read_at is None:
            conversations[other_id]["unread_count"] += 1

    result = []
    for other_id, info in conversations.items():
        other = session.get(User, other_id)
        result.append(
            ConversationRead(
                other_user_id=other_id,
                other_user_name=other.full_name if other else "Unknown",
                other_user_avatar_url=other.avatar_url if other else None,
                **info,
            )
        )
    result.sort(key=lambda c: c.last_message_at, reverse=True)
    return result


@router.get("/unread-count", response_model=UnreadCount)
def unread_count(
    session: Session = Depends(get_session),
    user: User = Depends(get_current_user),
):
    unread = session.exec(
        select(DirectMessage).where(
            DirectMessage.recipient_id == user.id, DirectMessage.read_at.is_(None)
        )
    ).all()
    return UnreadCount(unread_count=len(unread))


@router.get("/with/{other_user_id}", response_model=list[MessageRead])
def get_thread(
    other_user_id: int,
    session: Session = Depends(get_session),
    user: User = Depends(get_current_user),
):
    messages = session.exec(
        select(DirectMessage)
        .where(
            or_(
                and_(
                    DirectMessage.sender_id == user.id,
                    DirectMessage.recipient_id == other_user_id,
                ),
                and_(
                    DirectMessage.sender_id == other_user_id,
                    DirectMessage.recipient_id == user.id,
                ),
            )
        )
        .order_by(DirectMessage.created_at)
    ).all()

    unread = [m for m in messages if m.recipient_id == user.id and m.read_at is None]
    for m in unread:
        m.read_at = datetime.utcnow()
        session.add(m)
    if unread:
        session.commit()

    return messages


@router.post("", response_model=MessageRead)
def send_message(
    payload: MessageCreate,
    session: Session = Depends(get_session),
    user: User = Depends(get_current_user),
):
    content = payload.content.strip()
    if not content:
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    if payload.recipient_id == user.id:
        raise HTTPException(status_code=400, detail="You cannot message yourself")

    recipient = session.get(User, payload.recipient_id)
    if not recipient:
        raise HTTPException(status_code=404, detail="User not found")

    if not _has_existing_thread(session, user.id, payload.recipient_id):
        if user.role == RoleEnum.fan and recipient.role == RoleEnum.celebrity:
            profile = session.exec(
                select(CelebrityProfile).where(CelebrityProfile.user_id == recipient.id)
            ).first()
            follows = profile and session.exec(
                select(CelebrityFollow).where(
                    CelebrityFollow.follower_user_id == user.id,
                    CelebrityFollow.celebrity_id == profile.id,
                )
            ).first()
            if not follows:
                raise HTTPException(
                    status_code=400, detail="Follow this star before you can message them"
                )

    message = DirectMessage(sender_id=user.id, recipient_id=payload.recipient_id, content=content)
    session.add(message)
    session.commit()
    session.refresh(message)
    return message
