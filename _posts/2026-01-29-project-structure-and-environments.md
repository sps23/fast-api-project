---
layout: post
title: "Project Structure, Virtual Environments, and Packaging for FastAPI Projects"
date: 2026-01-29
categories: [Python, Project Setup]
tags: [venv, pyproject, requirements, project-structure, environment-variables]
excerpt: "Set up a Python backend project so it stays easy to run, test, and evolve as your FastAPI application grows."
reading_time: 8
---

## Why This Lesson Matters

A small demo can live in one file. A real backend should not.

Once an API starts growing, the lack of structure quickly becomes expensive: dependencies drift, configuration gets duplicated, tests are hard to locate, and onboarding takes too long. This lesson is about building a project layout that can scale with you.

## Start with an Isolated Environment

A virtual environment keeps project dependencies separate from your global Python installation.

```bash
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
```

Why this matters:

- different projects can use different package versions,
- local setup becomes reproducible,
- accidental global installs are avoided.

When you are done working:

```bash
deactivate
```

## A Practical Backend Layout

A good beginner-friendly layout for a FastAPI service looks like this:

```text
FastAPIProject/
  app/
    api/
    core/
    models/
    services/
  tests/
  requirements.txt
  requirements-dev.txt
  README.md
```

What each part is for:

- `app/api/` — route handlers and API wiring
- `app/core/` — settings, shared utilities, cross-cutting concerns
- `app/models/` — domain or persistence models
- `app/services/` — business logic
- `tests/` — unit and integration tests

## Runtime vs Development Dependencies

Keep production dependencies separate from development tooling.

### Example `requirements.txt`

```text
fastapi
uvicorn[standard]
pydantic
```

### Example `requirements-dev.txt`

```text
-r requirements.txt
pytest
httpx
ruff
mypy
```

This separation helps you:

- deploy smaller environments,
- keep CI intentional,
- avoid shipping tools that are only needed for development.

## `requirements.txt` or `pyproject.toml`?

Both can work.

- Use `requirements.txt` when you want a simple, familiar setup.
- Use `pyproject.toml` when you want modern packaging and tool configuration in one place.

A minimal `pyproject.toml` might look like this:

```toml
[project]
name = "fastapi-project"
version = "0.1.0"
dependencies = [
  "fastapi",
  "uvicorn[standard]",
]

[tool.ruff]
line-length = 100

[tool.pytest.ini_options]
testpaths = ["tests"]
```

## Configuration Basics

Application settings should come from environment variables instead of hard-coded values.

```python
from pydantic import BaseModel
import os


class Settings(BaseModel):
    app_name: str = os.getenv("APP_NAME", "FastAPI Project")
    debug: bool = os.getenv("DEBUG", "false").lower() == "true"
```

Common examples of environment-driven configuration:

- application name,
- debug mode,
- database URL,
- secret keys,
- external service endpoints.

## Practice Exercise

Take a toy FastAPI app and reorganize it into folders for API routes, services, and core settings. Then add one configuration object that reads values from the environment.

## Self-Check

By the end of this lesson, you should be able to answer:

- Can I recreate the project from dependency files alone?
- Can a teammate understand where code belongs?
- Can I explain which dependencies are runtime-only and which are dev-only?

## Key Takeaways

1. Use `venv` to isolate dependencies.
2. Choose a folder structure early so growth stays manageable.
3. Separate runtime dependencies from development tooling.
4. Read configuration from the environment, not source code.

Next, I will build on this structure with more advanced async patterns and production-oriented FastAPI practices.

