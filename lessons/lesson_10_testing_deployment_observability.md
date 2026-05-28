# Lesson 10 - Testing, Deployment, and Observability

## Goal
Ship a FastAPI service with confidence and production readiness.

## What You Should Know After This Lesson
- How to test routes and services with `pytest`
- How to package and run with Docker
- How to add basic observability (logs, health checks, metrics)

## Topics
1. **Testing strategy**
   - unit tests for services
   - integration tests for routes
   - test DB isolation
2. **Error handling and reliability**
   - consistent error envelopes
   - startup/shutdown checks
3. **Deployment basics**
   - Dockerfile, env config, uvicorn workers
4. **Observability**
   - structured logs
   - `/health` and readiness checks

## Practice (90-120 min)
- Add tests for create/get/list book endpoints.
- Add Docker support and a health endpoint.
- Add request ID logging and basic latency measurement.

## Deliverable
A tested API with containerized run instructions and observable behavior.

## Self-Check
- Can I run tests and verify coverage before release?
- Can I diagnose a failing request from logs alone?

## Graduation Checklist
- Typed endpoints and validated schemas
- Async-safe service boundaries
- DB migrations in source control
- CI-ready tests and containerized app

