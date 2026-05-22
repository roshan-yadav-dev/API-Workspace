from passlib.context import CryptContext
from jose import jwt
from datetime import datetime,timedelta
from dotenv import load_dotenv
import os

load_dotenv()

SECRET_KEY=os.getenv("SECRET_KEY")

ALGORITHM="HS256"

if not SECRET_KEY:
    raise ValueError(
        "SECRET_KEY not found"
    )

pwd_context=CryptContext(
    schemes=["bcrypt"]
)


def hash_password(password):

    return pwd_context.hash(
        password
    )


def verify_password(
    plain,
    hashed
):

    return pwd_context.verify(
        plain,
        hashed
    )


def create_token(data):

    payload=data.copy()

    payload["exp"]=(
        datetime.utcnow()
        +
        timedelta(hours=2)
    )

    return jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=
        ALGORITHM
    )