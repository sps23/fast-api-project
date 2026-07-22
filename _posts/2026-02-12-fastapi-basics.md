---
layout: post
title: "Introduction to FastAPI"
date: 2026-02-12
categories: [FastAPI, APIs]
tags: [fastapi, rest-api, async, python, web-framework]
excerpt: "Build modern, fast REST APIs with FastAPI, leveraging Python type hints and async programming."
reading_time: 11
---

## Introduction

FastAPI is a modern, fast (high-performance) web framework for building APIs with Python. It's built on top of Starlette for the web parts and Pydantic for the data parts, making it incredibly powerful and easy to use.

## Why FastAPI?

- **Fast** - One of the fastest Python frameworks
- **Intuitive** - Great editor support and error messages
- **Easy to learn** - Straightforward and Pythonic
- **Type hints** - Built-in validation and documentation
- **Production-ready** - Security, deployment options
- **Automatic API docs** - Swagger UI and ReDoc

## Installation

```bash
pip install fastapi uvicorn[standard]
```

- `fastapi` - The framework
- `uvicorn` - The ASGI server to run the app

## Your First FastAPI Application

```python
# main.py
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello, World!"}

@app.get("/items/{item_id}")
def read_item(item_id: int):
    return {"item_id": item_id}
```

Run it:

```bash
uvicorn main:app --reload
```

Visit `http://localhost:8000` in your browser!

## Automatic API Documentation

FastAPI automatically generates interactive API documentation:

- **Swagger UI**: `http://localhost:8000/docs`
- **ReDoc**: `http://localhost:8000/redoc`

## Request and Response Models

Use Pydantic models for request/response validation:

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Item(BaseModel):
    name: str
    price: float
    is_offer: bool = None

@app.post("/items/")
def create_item(item: Item):
    return item

@app.get("/items/{item_id}")
def read_item(item_id: int, q: str = None):
    return {"item_id": item_id, "q": q}
```

## HTTP Methods

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

items = []

# GET - Retrieve resources
@app.get("/items/")
def list_items():
    return items

@app.get("/items/{item_id}")
def get_item(item_id: int):
    return items[item_id]

# POST - Create resources
@app.post("/items/")
def create_item(item: Item):
    items.append(item)
    return item

# PUT - Replace resources
@app.put("/items/{item_id}")
def update_item(item_id: int, item: Item):
    items[item_id] = item
    return item

# DELETE - Remove resources
@app.delete("/items/{item_id}")
def delete_item(item_id: int):
    del items[item_id]
    return {"deleted": item_id}
```

## Path Parameters and Query Parameters

```python
@app.get("/items/{item_id}")
def read_item(
    item_id: int,  # Path parameter (required)
    q: str = None,  # Query parameter (optional)
    skip: int = 0,  # Query parameter with default
    limit: int = 10  # Query parameter with default
):
    return {
        "item_id": item_id,
        "q": q,
        "skip": skip,
        "limit": limit
    }

# Usage:
# /items/42?q=search&skip=5&limit=20
```

## Request Body with Multiple Models

```python
from pydantic import BaseModel

class Item(BaseModel):
    name: str
    price: float

class User(BaseModel):
    username: str
    email: str

@app.post("/offers/")
def create_offer(item: Item, user: User):
    return {
        "item": item,
        "user": user
    }
```

## Status Codes

```python
from fastapi import FastAPI, status

@app.post("/items/", status_code=status.HTTP_201_CREATED)
def create_item(item: Item):
    return item

@app.delete("/items/{item_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_item(item_id: int):
    pass
```

## Error Handling

```python
from fastapi import FastAPI, HTTPException, status

app = FastAPI()

items = {"foo": "bar"}

@app.get("/items/{item_id}")
def read_item(item_id: str):
    if item_id not in items:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Item not found"
        )
    return items[item_id]
```

## Async Endpoints

```python
import asyncio
from fastapi import FastAPI

app = FastAPI()

@app.get("/async-items/")
async def read_async_items():
    await asyncio.sleep(1)  # Simulate I/O operation
    return {"items": ["item1", "item2"]}

@app.post("/async-process/")
async def process_async(data: dict):
    # Can handle multiple requests concurrently!
    result = await some_async_operation(data)
    return result

async def some_async_operation(data):
    await asyncio.sleep(2)
    return {"processed": data}
```

## Dependencies

```python
from fastapi import FastAPI, Depends

app = FastAPI()

def get_current_user(token: str):
    if not token:
        raise HTTPException(status_code=401)
    return {"user": "alice", "token": token}

@app.get("/protected/")
def protected_route(user: dict = Depends(get_current_user)):
    return {"message": f"Hello, {user['user']}!"}

# Usage:
# /protected/?token=abc123
```

## Security

FastAPI provides built-in security utilities:

```python
from fastapi import FastAPI, HTTPException, status, Security
from fastapi.security import HTTPBearer, HTTPAuthCredentials
import jwt

app = FastAPI()
security = HTTPBearer()

SECRET_KEY = "your-secret-key"

def verify_token(credentials: HTTPAuthCredentials = Security(security)):
    try:
        payload = jwt.decode(
            credentials.credentials,
            SECRET_KEY,
            algorithms=["HS256"]
        )
        username = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401)
        return username
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401)

@app.get("/secure/")
def secure_endpoint(username: str = Depends(verify_token)):
    return {"username": username}
```

## Complete Example

```python
from fastapi import FastAPI, HTTPException, status, Depends
from pydantic import BaseModel
from typing import List

app = FastAPI(title="Blog API", version="1.0.0")

class Post(BaseModel):
    title: str
    content: str
    published: bool = False

posts_db = []

@app.get("/posts/", response_model=List[Post])
async def list_posts(skip: int = 0, limit: int = 10):
    return posts_db[skip:skip+limit]

@app.get("/posts/{post_id}", response_model=Post)
async def get_post(post_id: int):
    if post_id >= len(posts_db):
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post not found"
        )
    return posts_db[post_id]

@app.post("/posts/", response_model=Post, status_code=status.HTTP_201_CREATED)
async def create_post(post: Post):
    posts_db.append(post)
    return post

@app.put("/posts/{post_id}", response_model=Post)
async def update_post(post_id: int, post: Post):
    if post_id >= len(posts_db):
        raise HTTPException(status_code=404)
    posts_db[post_id] = post
    return post

@app.delete("/posts/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_post(post_id: int):
    if post_id >= len(posts_db):
        raise HTTPException(status_code=404)
    del posts_db[post_id]
```

## Testing FastAPI Applications

```python
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)

def test_create_post():
    response = client.post(
        "/posts/",
        json={"title": "Test", "content": "Content"}
    )
    assert response.status_code == 201
    assert response.json()["title"] == "Test"

def test_list_posts():
    response = client.get("/posts/")
    assert response.status_code == 200
```

## Key Takeaways

1. FastAPI makes building APIs incredibly simple
2. Type hints provide automatic validation and documentation
3. Async support allows handling many concurrent requests
4. Automatic API docs are generated automatically
5. Pydantic models validate request/response data
6. Error handling and security features are built-in

## Best Practices

- Use async functions for I/O operations
- Validate all inputs with Pydantic
- Use proper HTTP status codes
- Structure larger apps into routers and modules
- Write tests for your endpoints
- Document your endpoints with docstrings

## Next Steps

You now have the fundamentals of FastAPI! Next topics to explore:

- Database integration (SQLAlchemy, async drivers)
- Authentication and authorization
- Middleware and background tasks
- Deployment strategies

In the next post, we'll explore **Database Integration with FastAPI**!

---

**Happy API building!** 🚀

