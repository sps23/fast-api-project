---
layout: post
title: "Async Programming Fundamentals with Python"
date: 2026-02-05
categories: [Python, Async]
tags: [asyncio, async-await, concurrency, performance]
excerpt: "Master asynchronous programming in Python with asyncio, allowing your programs to handle multiple tasks efficiently."
reading_time: 12
---

## Introduction

Asynchronous programming is a powerful paradigm that allows your Python programs to handle multiple tasks efficiently without blocking. In this post, we'll explore the fundamentals of async programming using Python's `asyncio` module.

## Why Async Programming?

Consider a scenario where your program needs to:

1. Make multiple API calls
2. Read/write files
3. Query databases
4. Process data concurrently

Without async, these operations would happen sequentially, wasting time waiting for I/O operations to complete.

With async programming, while one operation waits (e.g., for a network response), other operations can proceed. This dramatically improves performance and scalability.

## Key Concepts

### Coroutines

A coroutine is a function that can be paused and resumed. They're defined with `async def`:

```python
import asyncio

async def greet(name):
    print(f"Hello, {name}!")
    await asyncio.sleep(1)
    print(f"Goodbye, {name}!")

# Coroutines must be awaited or run with asyncio.run()
asyncio.run(greet("Sylwester"))
```

### Await

The `await` keyword pauses the coroutine at that point, allowing other coroutines to run:

```python
async def fetch_data(url):
    print(f"Fetching {url}...")
    await asyncio.sleep(2)  # Simulate network delay
    print(f"Done fetching {url}")
    return f"Data from {url}"

asyncio.run(fetch_data("https://api.example.com"))
```

### Tasks

Tasks allow multiple coroutines to run concurrently:

```python
async def fetch_user(user_id):
    print(f"Fetching user {user_id}...")
    await asyncio.sleep(1)
    return f"User {user_id}"

async def main():
    # Create tasks concurrently
    task1 = asyncio.create_task(fetch_user(1))
    task2 = asyncio.create_task(fetch_user(2))
    task3 = asyncio.create_task(fetch_user(3))
    
    # Wait for all to complete
    results = await asyncio.gather(task1, task2, task3)
    print(results)

asyncio.run(main())
```

## Practical Examples

### Example 1: Concurrent API Calls

```python
import asyncio
import httpx  # Or any async HTTP library

async def fetch_url(client, url):
    print(f"Fetching {url}...")
    response = await client.get(url)
    print(f"Status from {url}: {response.status_code}")
    return response.text

async def fetch_multiple_urls():
    urls = [
        "https://api.github.com",
        "https://api.github.com/users/github",
        "https://api.github.com/repos/torvalds/linux"
    ]
    
    async with httpx.AsyncClient() as client:
        tasks = [fetch_url(client, url) for url in urls]
        results = await asyncio.gather(*tasks)
    
    return results

# Run it
asyncio.run(fetch_multiple_urls())
```

### Example 2: Producer-Consumer Pattern

```python
import asyncio

async def producer(queue):
    for i in range(5):
        print(f"Producing item {i}")
        await queue.put(i)
        await asyncio.sleep(1)

async def consumer(queue, consumer_id):
    while True:
        item = await queue.get()
        print(f"Consumer {consumer_id} received {item}")
        await asyncio.sleep(2)
        queue.task_done()

async def main():
    queue = asyncio.Queue()
    
    # Create producer and consumers
    prod = asyncio.create_task(producer(queue))
    cons1 = asyncio.create_task(consumer(queue, 1))
    cons2 = asyncio.create_task(consumer(queue, 2))
    
    # Wait for producer to finish
    await prod
    # Wait for queue to be processed
    await queue.join()
    
    # Cancel consumers
    cons1.cancel()
    cons2.cancel()

asyncio.run(main())
```

### Example 3: Timeout Handling

```python
async def slow_operation():
    await asyncio.sleep(5)
    return "Done"

async def main():
    try:
        result = await asyncio.wait_for(slow_operation(), timeout=2)
        print(result)
    except asyncio.TimeoutError:
        print("Operation timed out!")

asyncio.run(main())
```

## Common Patterns

### Running Multiple Coroutines

```python
# Using gather - waits for all
results = await asyncio.gather(coro1(), coro2(), coro3())

# Using wait - more control
done, pending = await asyncio.wait([coro1(), coro2()], return_when=asyncio.FIRST_COMPLETED)

# Using wait_for - with timeout
result = await asyncio.wait_for(coro(), timeout=5)
```

### Error Handling

```python
async def risky_operation():
    await asyncio.sleep(1)
    raise ValueError("Something went wrong!")

async def safe_gather():
    try:
        results = await asyncio.gather(
            risky_operation(),
            risky_operation(),
            return_exceptions=True  # Don't stop on first exception
        )
        for result in results:
            if isinstance(result, Exception):
                print(f"Error: {result}")
            else:
                print(f"Success: {result}")
    except Exception as e:
        print(f"Unexpected error: {e}")

asyncio.run(safe_gather())
```

### Event Callbacks

```python
async def my_operation():
    print("Starting operation...")
    await asyncio.sleep(2)
    return "Complete"

def on_complete(task):
    print(f"Task completed: {task.result()}")

async def main():
    task = asyncio.create_task(my_operation())
    task.add_done_callback(on_complete)
    await task

asyncio.run(main())
```

## Async Context Managers

```python
class AsyncResource:
    async def __aenter__(self):
        print("Acquiring resource...")
        await asyncio.sleep(1)
        return self
    
    async def __aexit__(self, exc_type, exc_val, exc_tb):
        print("Releasing resource...")
        await asyncio.sleep(1)

async def use_resource():
    async with AsyncResource() as resource:
        print("Using resource...")
        await asyncio.sleep(1)

asyncio.run(use_resource())
```

## Performance Comparison

```python
import time

# Sequential - takes 9 seconds
async def sequential():
    start = time.time()
    for i in range(3):
        await asyncio.sleep(3)
    print(f"Sequential: {time.time() - start:.2f}s")

# Concurrent - takes 3 seconds
async def concurrent():
    start = time.time()
    await asyncio.gather(
        asyncio.sleep(3),
        asyncio.sleep(3),
        asyncio.sleep(3)
    )
    print(f"Concurrent: {time.time() - start:.2f}s")

asyncio.run(sequential())
asyncio.run(concurrent())
```

## Best Practices

1. **Use `asyncio.create_task()` for concurrent execution**
2. **Avoid blocking operations in async code** - they defeat the purpose
3. **Use `async with` for resource management**
4. **Handle exceptions properly** - use `return_exceptions=True` in gather
5. **Set timeouts** - prevent tasks from running indefinitely
6. **Profile your code** - ensure async actually improves performance

## Common Pitfalls

```python
# ❌ WRONG: Blocking operation in async context
async def bad_operation():
    time.sleep(5)  # This blocks everything!
    return "Done"

# ✅ CORRECT: Use async sleep
async def good_operation():
    await asyncio.sleep(5)
    return "Done"

# ❌ WRONG: Forgetting await
async def main():
    result = fetch_data()  # Missing await!

# ✅ CORRECT: Always await coroutines
async def main():
    result = await fetch_data()
```

## Key Takeaways

1. Async programming allows concurrent execution without threading
2. `async def` defines coroutines, `await` pauses them
3. Use `asyncio.gather()` for concurrent execution
4. Handle timeouts and errors properly
5. Async is ideal for I/O-bound operations (network, files, databases)

## Next Steps

With async fundamentals down, you're ready to explore:

- FastAPI for building async APIs
- Advanced async patterns
- Testing async code

In the next post, we'll dive into **FastAPI Basics** and see how async makes APIs incredibly fast!

---

**Got questions about async?** Let me know! 🚀

