from pydantic import BaseModel

class RequestItem(BaseModel):
    method:str
    url:str
    body:str | None=None
    headers:str | None=None


class Collection(BaseModel):
    name:str
    requests:list[RequestItem]=[]