---
layout: post
title: "Pydantic Models and Validation in FastAPI"
date: 2026-02-19
categories: [FastAPI, Validation]
tags: [pydantic, validation, dto, fastapi, schemas]
excerpt: "Use Pydantic models to enforce API contracts, validate payloads automatically, and separate input models from response models cleanly."
reading_time: 8
---

## Why Pydantic Matters

One of the strongest parts of FastAPI is that request and response contracts are explicit.

Pydantic models make that possible by validating incoming data, documenting your API schema, and helping you separate transport concerns from internal business logic.

## Start with Clear Request and Response Models

For a book catalog API, separate what clients send from what they receive.

```python
from pydantic import BaseModel, Field


class BookCreate(BaseModel):
    title: str = Field(min_length=2, max_length=200)
    publication_year: int = Field(ge=1450, le=2100)
    isbn: str


class BookUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=2, max_length=200)
    publication_year: int | None = Field(default=None, ge=1450, le=2100)
    isbn: str | None = None


class BookOut(BaseModel):
    id: int
    title: str
    publication_year: int
    isbn: str
```

## Required vs Optional Fields

Use required fields when the API cannot function without a value. Use optional fields when partial updates or progressive rollout are needed.

That distinction matters because it shapes:

- client expectations,
- validation behavior,
- backward compatibility.

## Add Custom Validation

Field constraints are useful, but some rules need custom logic.

```python
from pydantic import BaseModel, field_validator


class BookCreate(BaseModel):
    title: str
    publication_year: int
    isbn: str

    @field_validator("isbn")
    @classmethod
    def validate_isbn(cls, value: str) -> str:
        normalized = value.replace("-", "")
        if len(normalized) not in {10, 13} or not normalized.isdigit():
            raise ValueError("ISBN must contain 10 or 13 digits")
        return normalized
```

## FastAPI Gives You 422 Errors Automatically

When incoming data fails validation, FastAPI returns a structured `422 Unprocessable Entity` response.

That is a feature, not an inconvenience. It gives clients fast feedback and reduces the need for repetitive validation code inside route handlers.

## Keep DTO Boundaries Clean

A good rule is:

- request models describe external input,
- response models describe external output,
- internal models can evolve separately.

This helps prevent accidental leakage of:

- internal IDs,
- debug fields,
- persistence-specific details,
- security-sensitive values.

## Example Route

```python
from fastapi import FastAPI

app = FastAPI()


@app.post("/books", response_model=BookOut)
async def create_book(payload: BookCreate) -> BookOut:
    created = {
        "id": 1,
        "title": payload.title,
        "publication_year": payload.publication_year,
        "isbn": payload.isbn,
    }
    return BookOut(**created)
```

## Evolving Schemas Safely

Backward-compatible changes are usually safer when you:

- add new optional fields,
- keep old fields stable for a transition period,
- version only when necessary.

## Practice Exercise

Define `BookCreate`, `BookUpdate`, and `BookOut`, then add:

- minimum title length,
- a year range,
- and an ISBN format validator.

## Key Takeaways

1. Pydantic turns schemas into executable contracts.
2. Request and response models should be distinct.
3. Constraints and custom validators work well together.
4. FastAPI's automatic validation errors are part of the developer experience.
5. Schema evolution should favor compatibility first.

Strong validation makes APIs easier to trust, test, and maintain.

