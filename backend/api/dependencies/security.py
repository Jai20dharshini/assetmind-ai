from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from backend.auth.jwt_handler import decode_access_token

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/token")

async def get_current_user_clearance(token: str = Depends(oauth2_scheme)) -> dict:
    payload = decode_access_token(token)
    if not payload:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials/Clearance token expired.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    return payload

class RoleRequirementChecker:
    def __init__(self, permitted_roles: list):
        self.permitted_roles = permitted_roles

    def __call__(self, current_user: dict = Depends(get_current_user_clearance)):
        if current_user.get("role") not in self.permitted_roles:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Access denied. Insufficient operational clearance permissions."
            )
        return current_user