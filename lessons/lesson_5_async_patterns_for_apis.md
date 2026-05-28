# Lesson 5 - Async Patterns for API Services

## Goal
Apply async design patterns you will actually use in FastAPI services.

## What You Should Know After This Lesson
- How to design non-blocking service layers
- How to handle retries, timeouts, and backpressure
- How to avoid common async anti-patterns

## Topics
1. **Service boundaries**
   - async routers -> async services -> async data access
2. **Timeouts and retries**
   - bounded retries with jitter
3. **Concurrency limits**
   - semaphores for fan-out calls
4. **Anti-patterns**
   - `requests` in async route handlers
   - CPU-heavy work on event loop thread

## Practice (60 min)
- Build a small async service function that calls 3 external endpoints.
- Add:
  - per-call timeout
  - max concurrency limit
  - fallback response on partial failure

## Deliverable
`service_async_patterns.py` with unit-testable functions.

## Self-Check
- Can I defend timeout values and retry policy choices?
- Can I explain where to put circuit breaking if needed?

## Next
Move to `lesson_6_fastapi_basics.md`.

