# Lesson 2 - Type Hints, Dataclasses, and Tooling

## Goal
Use Python as if it were "safely dynamic": add type hints and static checks to get Scala-like confidence.

## What You Should Know After This Lesson
- How to write and read type hints (`list[str]`, `dict[str, int]`, `Optional[T]`)
- How `dataclass` helps model immutable-ish domain objects
- How to use `mypy`, `ruff`, and `black` for quality gates

## Topics
1. **Type hints in functions and classes**
2. **Generics and common typing helpers**
   - `Optional`, `Union`, `Literal`, `TypedDict`
3. **`dataclass` vs classic class**
4. **Tooling loop**
   - Lint (`ruff`) -> format (`black`) -> type-check (`mypy`)

## Practice (45-60 min)
- Convert your Lesson 1 task list to fully typed code.
- Create a `Task` `@dataclass` with fields:
  - `id: int`
  - `title: str`
  - `done: bool = False`
- Add a `TaskRepository` class with typed methods.

## Deliverable
Create `typing_practice.py` and run static checks successfully.

## Self-Check
- Can I explain what type hints do and do not guarantee at runtime?
- Can I interpret a `mypy` error quickly?

## Next
Move to `lesson_3_project_structure_and_env.md`.

