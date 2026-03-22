"""
Pydantic schemas for the backend application.
These schemas define the structure of data for creating, updating, and responding with blog posts.
"""
from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class PostCreate(BaseModel):
    title: str
    summary: Optional[str] = ""
    content: str
    author: Optional[str] = "Anonymous"

class PostUpdate(BaseModel):
    title: Optional[str] = None
    summary: Optional[str] = None
    content: Optional[str] = None
    author: Optional[str] = None

class PostResponse(BaseModel):
    id: int
    title: str
    summary: str
    content: str
    author: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attribute = True