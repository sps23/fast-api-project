---
layout: post
title: "Testing, Deployment, and Observability for FastAPI Services"
date: 2026-03-12
categories: [FastAPI, Operations]
tags: [pytest, docker, health-checks, logging, observability, deployment]
excerpt: "Finish the learning path by making a FastAPI service testable, deployable, and easier to diagnose in production."
reading_time: 10
---

## The Last Mile Matters

A service is not complete when the endpoint works once on a laptop.

To be production-ready, it should be:

- testable,
- repeatable to run,
- observable when things go wrong.

## Test at More Than One Layer

A practical strategy is:

- unit tests for service logic,
- integration tests for routes,
- isolated database setup for test runs.

A tiny route test might look like this:

```python
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def test_health_endpoint():
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"
```

## Add a Health Endpoint

Health checks are a small feature with large operational value.

```python
from fastapi import FastAPI

app = FastAPI()


@app.get("/health")
async def healthcheck():
    return {"status": "ok"}
```

You can later extend this with dependency checks for the database or other required services.

## Package the App with Docker

A minimal container setup makes runtime more predictable.

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

Benefits:

- reproducible runtime,
- easier local parity,
- cleaner CI/CD handoff.

## Structured Logs Beat Ad-Hoc Prints

When debugging a failure, logs should answer:

- which request failed,
- how long it took,
- what dependency was involved,
- and whether the failure is repeatable.

Even a small request ID plus duration strategy is useful.

## Readiness vs Liveness

Two similar checks serve different purposes:

- **liveness**: is the app process running?
- **readiness**: can the app actually serve traffic safely?

That distinction matters once the app depends on a database, cache, or other services.

## Deployment Basics

Even before a full cloud setup, define:

- environment variables,
- startup command,
- exposed port,
- worker configuration,
- and test/build steps in CI.

For example, a simple release checklist could require:

1. tests pass,
2. image builds,
3. health endpoint responds,
4. logs include request identifiers.

## Practice Exercise

For a book catalog API:

- add tests for create/get/list routes,
- add Docker support,
- add `/health`,
- and record request ID plus latency in logs or response headers.

## Key Takeaways

1. Testing should cover both behavior and integration.
2. Health endpoints are essential operational tooling.
3. Docker reduces environment drift.
4. Observability starts with simple, consistent signals.
5. Production readiness is a set of habits, not one final step.

This lesson closes the learning path by turning a working FastAPI app into something you can run with more confidence.

