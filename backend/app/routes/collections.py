from fastapi import APIRouter
from models.collection import Collection
from pathlib import Path
import json

router = APIRouter()

BASE_DIR = Path(__file__).resolve().parent.parent.parent
DB = BASE_DIR / "data" / "db.json"


def read_db():

    if not DB.exists():

        DB.parent.mkdir(
            parents=True,
            exist_ok=True
        )

        with open(
    DB,
    "w",
    encoding="utf-8"
) as f:
            json.dump(
                {"collections": []},
                f
            )

    with open(DB, "r", encoding="utf-8") as f:
        return json.load(f)


def write_db(data):

    with open(
    DB,
    "w",
    encoding="utf-8"
) as f:
        json.dump(
            data,
            f,
            indent=4
        )


@router.get("/")
def get_collections():

    data = read_db()

    return data["collections"]


@router.post("/")
def create_collection(
    collection: Collection
):

    data = read_db()

    data["collections"].append(
        collection.model_dump()
    )

    write_db(data)

    return {
        "message": "saved"
    }


@router.delete("/{index}")
def delete_collection(
    index: int
):

    data = read_db()

    if index < len(
        data["collections"]
    ):

        data["collections"].pop(
            index
        )

        write_db(data)

    return {
        "message": "deleted"
    }