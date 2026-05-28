# Lesson 8 - Dependencies, Auth, and Middleware

## Goal
Master FastAPI dependency injection and cross-cutting concerns for real backend services.

## What You Should Know After This Lesson
- How dependency injection works in FastAPI
- How to implement simple API-key or JWT auth
- How middleware is used for logging, tracing, and request metadata

## Topics
1. **Dependency injection**
   - `Depends(...)`
   - shared dependencies (db session, config, current user)
2. **Authentication and authorization**
   - API key / bearer token patterns
   - role checks in dependencies
3. **Middleware**
   - request timing
   - correlation/request IDs
4. **Error handling**
   - custom exception handlers

## Practice (60-90 min)
- Add auth to the book catalog API.
- Add middleware that logs method, path, status, duration.
- Return a consistent error response shape.

## Deliverable
A secured API with at least one protected endpoint and traceable request logs.

## Self-Check
- Can I choose dependency scope intentionally?
- Can I implement auth checks without duplicating code in handlers?

## Next
Move to `lesson_9_database_integration.md`.

