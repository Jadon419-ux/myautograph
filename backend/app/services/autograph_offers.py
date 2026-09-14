from sqlmodel import Session

from app.models.autograph import AutographRequest
from app.models.celebrity import CelebrityProfile
from app.models.user import User
from app.models.wallet import WalletTransaction, WalletTransactionType


def settle_request_offer(session: Session, request: AutographRequest, fulfilled: bool) -> None:
    """Release the fan's held offer amount, charging it to them only if fulfilled.

    Must only be called once per request, guarded by the caller checking the
    request was still `pending` before this status change.
    """
    if request.offered_amount_kobo <= 0:
        return

    fan = session.get(User, request.fan_id)
    if not fan:
        return

    fan.wallet_held_kobo -= request.offered_amount_kobo

    if fulfilled:
        fan.wallet_balance_kobo -= request.offered_amount_kobo
        session.add(
            WalletTransaction(
                user_id=fan.id,
                type=WalletTransactionType.autograph_offer_charge,
                amount_kobo=-request.offered_amount_kobo,
                description="Autograph request offer",
            )
        )

        celebrity = session.get(CelebrityProfile, request.celebrity_id)
        if celebrity:
            celebrity_user = session.get(User, celebrity.user_id)
            celebrity_user.wallet_balance_kobo += request.offered_amount_kobo
            session.add(celebrity_user)
            session.add(
                WalletTransaction(
                    user_id=celebrity_user.id,
                    type=WalletTransactionType.autograph_sale,
                    amount_kobo=request.offered_amount_kobo,
                    description="Autograph request fulfilled",
                )
            )

    session.add(fan)
