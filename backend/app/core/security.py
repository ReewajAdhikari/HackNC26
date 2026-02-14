from datetime import datetime, timezone
from functools import lru_cache
from typing import Any

import jwt
from jwt import InvalidTokenError, PyJWKClient

from app.core.config import get_settings


class SupabaseTokenVerifier:
    def __init__(self) -> None:
        settings = get_settings()
        self.issuer = f"{settings.supabase_url}/auth/v1"
        self.audience = settings.supabase_jwt_audience
        self.algorithms = ["RS256"]
        self.jwks_client = PyJWKClient(f"{self.issuer}/.well-known/jwks.json")

    def verify_access_token(self, token: str) -> dict[str, Any]:
        try:
            signing_key = self.jwks_client.get_signing_key_from_jwt(token).key
            decoded_token = jwt.decode(
                token,
                signing_key,
                algorithms=self.algorithms,
                audience=self.audience,
                issuer=self.issuer,
            )
        except InvalidTokenError as error:
            raise ValueError("Token is invalid or expired") from error

        expiration = decoded_token.get("exp")
        if expiration is None:
            raise ValueError("Token is missing expiration")

        expiration_time = datetime.fromtimestamp(expiration, tz=timezone.utc)
        if expiration_time <= datetime.now(tz=timezone.utc):
            raise ValueError("Token has expired")

        return decoded_token


@lru_cache(maxsize=1)
def get_token_verifier() -> SupabaseTokenVerifier:
    return SupabaseTokenVerifier()
