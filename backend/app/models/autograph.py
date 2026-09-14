from datetime import datetime
from enum import Enum

from sqlmodel import SQLModel, Field


class AutographRequestStatus(str, Enum):
    pending = "pending"
    fulfilled = "fulfilled"
    declined = "declined"


class AutographRequestType(str, Enum):
    online = "online"
    onsite = "onsite"


class AutographMedium(str, Enum):
    digital = "digital"
    physical = "physical"


class AutographRequest(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    fan_id: int = Field(foreign_key="user.id")
    celebrity_id: int = Field(foreign_key="celebrityprofile.id")
    message: str = ""
    request_type: AutographRequestType = AutographRequestType.online
    status: AutographRequestStatus = AutographRequestStatus.pending
    reference_image_url: str = ""
    offered_amount_kobo: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)


class Autograph(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    celebrity_id: int = Field(foreign_key="celebrityprofile.id")
    request_id: int | None = Field(default=None, foreign_key="autographrequest.id")
    content_url: str
    caption: str = ""
    medium: AutographMedium = AutographMedium.digital
    recipient_name: str = ""
    owner_user_id: int | None = Field(default=None, foreign_key="user.id")
    verification_code: str = Field(unique=True, index=True)
    is_publicly_visible: bool = True
    issued_at: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
