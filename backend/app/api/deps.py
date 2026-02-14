from typing import Any

from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.core.security import SupabaseTokenVerifier, get_token_verifier

bearer_auth_scheme = HTTPBearer(auto_error=False)


def get_current_user_claims(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_auth_scheme),
    token_verifier: SupabaseTokenVerifier = Depends(get_token_verifier),
) -> dict[str, Any]:
    if credentials is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Missing bearer token",
        )

    token = credentials.credentials
    try:
        return token_verifier.verify_access_token(token)
    except ValueError as error:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=str(error),
        ) from error
