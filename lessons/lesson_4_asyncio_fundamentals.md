# Lesson 4 - asyncio Fundamentals

## Goal
Understand Python concurrency and map it to your Scala async intuition.

## What You Should Know After This Lesson
- Difference between concurrency and parallelism in Python
- How event loop, coroutine, and task relate
- When `async` helps and when it does not

## Topics
1. **Core terms**
   - coroutine (`async def`)
   - awaitable
   - task (`asyncio.create_task`)
2. **Event loop behavior**
3. **I/O-bound vs CPU-bound work**
4. **Structured async patterns**
   - `asyncio.gather`
   - cancellation and timeouts

## Scala Mapping
- `Future` composition -> `await` + `gather`
- ExecutionContext tuning -> event loop + worker pools
- Blocking calls in async code are still dangerous

## Practice (45-60 min)
- Build a script that makes 20 HTTP calls:
  - first sequentially
  - then concurrently with `gather`
- Compare elapsed time.

## Deliverable
`asyncio_benchmark.py` with a short timing report in comments.

## Self-Check
- Can I identify blocking code inside async functions?
- Can I reason about task cancellation and timeouts?

## Next
Move to `lesson_5_async_patterns_for_apis.md`.

