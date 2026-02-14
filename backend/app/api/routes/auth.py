from typing import Any

from fastapi import APIRouter, Depends

from app.api.deps import get_current_user_claims

router = APIRouter(prefix="/auth", tags=["auth"])


@router.get("/me")
def read_authenticated_user(
    user_claims: dict[str, Any] = Depends(get_current_user_claims),
) -> dict[str, Any]:
    return {
        "user_id": user_claims.get("sub"),
        "email": user_claims.get("email"),
        "role": user_claims.get("role"),
        "claims": user_claims,
    }
