# Lesson 7 - Pydantic Models and Validation

## Goal
Use Pydantic to enforce API contracts the same way you value schema safety in Scala.

## What You Should Know After This Lesson
- How request and response models are declared
- How validation errors are returned automatically
- How to separate internal models from API DTOs

## Topics
1. **Pydantic BaseModel**
   - field types, defaults, constraints
2. **Validation strategy**
   - required vs optional fields
   - custom validators
3. **DTO boundaries**
   - input model vs output model
4. **Schema evolution**
   - backward-compatible changes

## Practice (60 min)
For the book catalog API, define:
- `BookCreate`
- `BookUpdate`
- `BookOut`

Add validations:
- title min length
- publication year range
- ISBN format check

## Deliverable
Routes that accept typed payloads and return typed responses only.

## Self-Check
- Can I read and troubleshoot FastAPI 422 validation errors?
- Can I evolve API fields without breaking clients?

## Next
Move to `lesson_8_dependencies_auth_middleware.md`.

