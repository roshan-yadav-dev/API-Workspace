from fastapi import APIRouter
from pathlib import Path
import json

from models.user import (
    UserRegister,
    UserLogin
)

from services.auth_service import (
    hash_password,
    verify_password,
    create_token
)

router = APIRouter()


BASE_DIR = Path(__file__).resolve().parent.parent.parent

USER_DB = (
    BASE_DIR /
    "data" /
    "users.json"
)


def read_users():

    if not USER_DB.exists():

        USER_DB.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        with open(
            USER_DB,
            "w",
            encoding="utf-8"
        ) as f:

            json.dump(
                {"users":[]},
                f
            )

    with open(
        USER_DB,
        "r",
        encoding="utf-8"
    ) as f:

        return json.load(f)


def write_users(data):

    with open(
        USER_DB,
        "w",
        encoding="utf-8"
    ) as f:

        json.dump(
            data,
            f,
            indent=4
        )


@router.post(
"/register"
)
def register(
    user:UserRegister
):

    data = read_users()

    existing = next(

        (
            u
            for u
            in data["users"]

            if
            u["email"]
            ==
            user.email
        ),

        None
    )


    if existing:

        return {

        "error":
        "Email already exists"

        }


    hashed = hash_password(
        user.password
    )


    new_user={

    "username":
    user.username,

    "email":
    user.email,

    "password":
    hashed

    }


    data["users"].append(
        new_user
    )

    write_users(data)

    return {

    "message":
    "registered"

    }



@router.post(
"/login"
)
def login(
    user:UserLogin
):

    data = read_users()

    found = next(

        (
            u
            for u
            in data["users"]

            if
            u["email"]
            ==
            user.email
        ),

        None
    )


    if not found:

        return {

        "error":
        "user not found"

        }


    if not verify_password(

        user.password,

        found["password"]

    ):

        return {

        "error":
        "invalid password"

        }


    token = create_token({

        "email":
        user.email

    })


    return {

    "access_token":
    token,

    "username":
    found["username"]

    }