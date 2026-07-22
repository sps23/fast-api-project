---
layout: post
title: "FastAPI Dependencies, Auth, and Middleware"
date: 2026-02-26
categories: [FastAPI, Security]
tags: [depends, middleware, authentication, authorization, request-id]
excerpt: "Learn how FastAPI dependency injection, simple authentication, and middleware combine to support clean and traceable backend services."
reading_time: 9
---

## Cross-Cutting Concerns Need Structure

As soon as an API becomes real, route handlers should stop owning everything.

Authentication, database sessions, request metadata, and shared configuration belong in reusable dependencies and middleware rather than being duplicated across endpoints.

## Dependency Injection with `Depends`

FastAPI makes shared logic composable through dependencies.

```python
from fastapi import Depends, FastAPI, Header, HTTPException, status

app = FastAPI()


def require_api_key(x_api_key: str | None = Header(default=None)) -> str:
    if x_api_key != "dev-secret":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid API key",
        )
    return x_api_key


@app.get("/protected")
async def protected_route(_: str = Depends(require_api_key)):
    return {"message": "Access granted"}
```

This keeps route handlers small and focused.

## Good Dependency Candidates

Shared dependencies often include:

- settings objects,
- database sessions,
- authenticated user context,
- role or permission checks,
- shared service instances.

## Auth Patterns to Start With

For learning and smaller internal systems, start with one of these:

- API key in a header,
- bearer token,
- JWT verification dependency.

The key idea is not the specific scheme. It is that auth should be centralized and reusable.

## Add Role Checks Without Duplicating Code

```python
from fastapi import Depends, HTTPException


def require_admin(user: dict = Depends(lambda: {"role": "admin"})) -> dict:
    if user["role"] != "admin":
        raise HTTPException(status_code=403, detail="Forbidden")
    return user
```

In a real project, that user dependency would be resolved from a token or session.

## Middleware for Request Tracing

Middleware is a good place for request timing, correlation IDs, and structured logging.

```python
import time
from uuid import uuid4
from fastapi import FastAPI, Request

app = FastAPI()


@app.middleware("http")
async def request_context_middleware(request: Request, call_next):
    request_id = str(uuid4())
    started = time.perf_counter()

    response = await call_next(request)

    duration_ms = (time.perf_counter() - started) * 1000
    response.headers["X-Request-ID"] = request_id
    response.headers["X-Process-Time-Ms"] = f"{duration_ms:.2f}"
    return response
```

That single middleware gives each request a traceable identity.

## Consistent Error Handling

Custom exception handlers help enforce a stable error envelope.

```python
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse


class DomainError(Exception):
    def __init__(self, message: str):
        self.message = message


app = FastAPI()


@app.exception_handler(DomainError)
async def handle_domain_error(_: Request, exc: DomainError):
    return JSONResponse(
        status_code=400,
        content={"error": {"type": "domain_error", "message": exc.message}},
    )
```

## Practice Exercise

Enhance a book catalog API by:

- adding one protected endpoint,
- introducing a request logging middleware,
- and standardizing error responses.

## Key Takeaways

1. `Depends(...)` is the backbone of shared FastAPI behavior.
2. Authentication logic belongs in reusable dependencies.
3. Middleware is ideal for timing, logging, and request IDs.
4. Custom exception handlers help APIs stay consistent.
5. Cross-cutting concerns should be centralized, not repeated.

These patterns make services easier to reason about as the codebase grows.

