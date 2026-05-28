# Lesson 6 - FastAPI Basics and First Endpoints

## Goal
Build your first production-style FastAPI app with clear routing and OpenAPI docs.

## What You Should Know After This Lesson
- How to create routes and run FastAPI with Uvicorn
- How path/query/body params work
- How automatic docs are generated (`/docs`, `/openapi.json`)

## Topics
1. **Minimal app anatomy**
   - `FastAPI()` instance
   - path operations (`@app.get`, `@app.post`)
2. **Request parts**
   - path params, query params, headers
3. **Response basics**
   - status codes and JSON responses
4. **Project organization**
   - split routes into routers

## Practice (60-90 min)
Build a mini "book catalog" API:
- `GET /books`
- `GET /books/{id}`
- `POST /books`
- `DELETE /books/{id}`

## Deliverable
A working app with clean route modules and visible Swagger docs.

## Self-Check
- Can I explain how FastAPI builds OpenAPI from type hints?
- Can I separate route logic from business logic?

## Next
Move to `lesson_7_validation_and_pydantic.md`.

