---
layout: post
title: "Database Integration with FastAPI, SQLAlchemy, and Alembic"
date: 2026-03-05
categories: [FastAPI, Database]
tags: [sqlalchemy, alembic, postgresql, sqlite, repository-pattern]
excerpt: "Connect a FastAPI application to a relational database with clean session management, migrations, and a practical repository-service split."
reading_time: 10
---

## Why Persistence Changes the Design

Once an API stores real data, application structure matters even more.

You need:

- durable models,
- explicit schema changes,
- safe session handling,
- and a clean place for data access logic.

That is where SQLAlchemy and Alembic fit naturally.

## Model Entities Clearly

A simple `Book` model might look like this:

```python
from sqlalchemy import Integer, String
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class Book(Base):
    __tablename__ = "books"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    title: Mapped[str] = mapped_column(String(200), nullable=False, index=True)
    author: Mapped[str] = mapped_column(String(120), nullable=False)
    publication_year: Mapped[int]
```

Even in simple models, think about:

- indexes,
- nullable constraints,
- table naming,
- and future relationships.

## Manage Sessions Per Request

A request-scoped database session is a clean default for FastAPI.

```python
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

engine = create_engine("sqlite:///./app.db", future=True)
SessionLocal = sessionmaker(bind=engine, autoflush=False, autocommit=False)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
```

That dependency can then be injected into route handlers or repositories.

## Keep Repositories Separate from Services

A repository can focus on persistence concerns while a service layer coordinates business rules.

```python
from sqlalchemy.orm import Session


class BookRepository:
    def __init__(self, db: Session):
        self.db = db

    def list_books(self, offset: int = 0, limit: int = 20):
        return self.db.query(Book).offset(offset).limit(limit).all()
```

This split helps when testing because repositories and services can be validated independently.

## Use Alembic for Migrations

Manual schema changes do not scale. Track them in source control.

Typical commands:

```bash
alembic init alembic
alembic revision --autogenerate -m "create books table"
alembic upgrade head
```

Good migration habits:

- review generated migrations before applying them,
- make one logical schema change per revision,
- keep migration history in version control.

## SQLite vs PostgreSQL

For learning, SQLite is fine.

For production-minded design, PostgreSQL is usually a better default because it gives you:

- stronger concurrency behavior,
- richer SQL capabilities,
- better operational patterns for real services.

## Add Pagination Early

List endpoints should not return everything forever.

```python
@app.get("/books")
async def list_books(skip: int = 0, limit: int = 20):
    return {"skip": skip, "limit": limit}
```

Pagination is not just convenience. It protects performance.

## Practice Exercise

Add persistent CRUD support for a book catalog API with:

- a `books` table,
- an `authors` table,
- one migration,
- and a paginated list query.

## Key Takeaways

1. Database-backed APIs need explicit session management.
2. SQLAlchemy models should encode real constraints.
3. Alembic should own schema evolution.
4. Repository and service layers solve different problems.
5. Pagination should be treated as a baseline feature.

Persistence is where backend systems start becoming long-lived products instead of short-lived demos.

