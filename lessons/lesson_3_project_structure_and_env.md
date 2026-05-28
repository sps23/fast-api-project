# Lesson 3 - Project Structure, Virtual Environments, and Packaging

## Goal
Set up a maintainable Python backend project with clean dependency and environment management.

## What You Should Know After This Lesson
- How to isolate dependencies with `venv`
- How to structure backend code for growth
- How to manage runtime vs dev dependencies

## Topics
1. **Virtual environments**
   - Why `venv` matters
   - Activating/deactivating envs
2. **Project layout (recommended)**
   - `app/` (domain + API)
   - `tests/`
   - `requirements.txt` or `pyproject.toml`
3. **Dependency layers**
   - runtime deps vs dev tools
4. **Configuration basics**
   - `.env` files and environment variables

## Suggested Layout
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

## Practice (30-45 min)
- Reorganize a toy app into the layout above.
- Add one config object loaded from environment variables.

## Deliverable
Create a clean structure and a short `README.md` with run/test instructions.

## Self-Check
- Can I onboard a teammate with one page of setup instructions?
- Can I recreate my environment from dependency files only?

## Next
Move to `lesson_4_asyncio_fundamentals.md`.

