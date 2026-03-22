"""
run with uvicorn main:app --reload
API Docs: http://127.0.0.1:8000/docs
"""
from fastapi import FastAPI, Depends, HTTPException 
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from database import engine, get_db, Base
from models import Post
from schemas import PostCreate, PostUpdate, PostResponse

#Create database tables
Base.metadata.create_all(bind=engine)

# App Setup
app = FastAPI(title="Blog API")

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:3000",
        "http://localhost:3000",
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        ],  # Allow all origins (for development)
    allow_credentials=True,  # Allow cookies and authentication
    allow_methods=["*"],  # Allow all HTTP methods
    allow_headers=["*"],  # Allow all headers
)
# API Routes
@app.get("/api/posts", response_model=List[PostResponse])
def get_all_posts(db: Session = Depends(get_db)):
    posts = db.query(Post).order_by(Post.created_at.desc()).all()
    return posts

@app.get('/api/posts/{post_id}', response_model=PostResponse)
def get_post(post_id: int, db: Session = Depends(get_db)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    return post 

@app.post('/api/posts', response_model=PostResponse)
def create_post(post: PostCreate, db: Session = Depends(get_db)):
    new_post = Post(
        title=post.title,
        summary=post.summary,
        content=post.content,
        author=post.author,
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)
    return new_post

@app.put('/api/posts/{post_id}', response_model=PostResponse)
def update_post(post_id: int, post_update: PostUpdate, db: Session = Depends(get_db)):
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    if post_update.title is not None:
        post.title = post_update.title
    if post_update.summary is not None:
        post.summary = post_update.summary
    if post_update.content is not None:
        post.content = post_update.content
    if post_update.author is not None:
        post.author = post_update.author
    
    db.commit()
    db.refresh(post)
    return post

@app.delete('/api/posts/{post_id}')
def delete_post(post_id: int, db: Session = Depends(get_db)):    
    post = db.query(Post).filter(Post.id == post_id).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    db.delete(post)
    db.commit()
    return {"detail": "Post deleted successfully"}

#seed some initial data
@app.on_event("startup")
async def seed_data():
    db = next(get_db())

    if db.query(Post).count() == 0:
        samples = [
            Post(
                title="First Post",
                summary="This is the summary of the first post.",
                content="This is the content of the first post. It has more details.",
                author="Alice",
            ),
            Post(
                title="Second Post",
                summary="Summary of the second post.",
                content="Content of the second post goes here. It is very informative.",
                author="Bob",
            ),
            Post(
                title="Third Post",
                summary="A brief summary of the third post.",
                content="The third post contains interesting insights and information.",
                author="Charlie",
            ),
        ]
        for post in samples:
            db.add(post)
        db.commit()
    db.close()