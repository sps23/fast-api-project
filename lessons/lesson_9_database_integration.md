# Lesson 9 - Database Integration (SQLAlchemy + Alembic)

## Goal
Connect FastAPI to a relational database with migrations and clean repository patterns.

## What You Should Know After This Lesson
- How to model entities with SQLAlchemy
- How to create and run migrations with Alembic
- How to manage DB sessions safely in request scope

## Topics
1. **ORM fundamentals**
   - table models, relationships, indexes
2. **Session lifecycle**
   - per-request session dependency
3. **Migrations**
   - create, review, and apply migration scripts
4. **Data access design**
   - repository/service split

## Practice (90 min)
- Add PostgreSQL (or SQLite for learning) to the book catalog API.
- Create tables for `books` and `authors`.
- Add one migration and one query with pagination.

## Deliverable
Persistent CRUD endpoints backed by migrations and repository methods.

## Self-Check
- Can I explain transaction boundaries in request handling?
- Can I rollback safely on failures?

## Next
Move to `lesson_10_testing_deployment_observability.md`.

