# Lesson 1 - Python Basics for Scala Backend Developers

## Goal
Build a strong Python foundation by mapping familiar Scala concepts to Python syntax and runtime behavior.

## What You Should Know After This Lesson
- How Python modules, variables, and control flow differ from Scala
- The difference between dynamic typing and optional type hints
- Core built-in collections (`list`, `dict`, `set`, `tuple`)
- Functions, classes, exceptions, and idiomatic Python style

## Scala -> Python Mental Model
- `val`/`var` -> name binding; mutability depends on object type
- `Option`/`Try` -> `None` + exceptions (and later explicit result models)
- Case classes -> `dataclass` / `pydantic` models (later lessons)
- For comprehensions -> list/dict/set comprehensions

## Topics
1. **Syntax essentials**
   - Indentation-based blocks
   - Truthy/falsy values
   - `if` / `elif` / `else`
2. **Functions**
   - `def`, default args, keyword args
   - Return values and `None`
3. **Collections**
   - `list` vs `tuple`, `dict`, `set`
   - Iteration with `for`, `enumerate`, comprehensions
4. **Classes and objects**
   - `__init__`, instance attributes, methods
5. **Errors and exceptions**
   - `try/except/finally`, raising custom errors

## Practice (45-60 min)
- Build a tiny in-memory task list:
  - Add task
  - Mark done
  - Filter done/pending
  - Print summary stats

## Deliverable
Create `python_basics_practice.py` with:
- At least 3 functions
- 1 class
- 1 comprehension
- 1 exception handling block

## Self-Check
- Can I explain when to use `list` vs `tuple`?
- Can I write Python loops and comprehensions naturally?
- Can I read stack traces and fix simple runtime errors?

## Next
Move to `lesson_2_type_hints_and_tooling.md`.

