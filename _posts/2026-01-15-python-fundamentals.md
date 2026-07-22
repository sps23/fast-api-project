---
layout: post
title: "Getting Started with Python Fundamentals"
date: 2026-01-15
categories: [Python, Fundamentals]
tags: [python, basics, beginners, variables, data-types]
excerpt: "An introduction to Python basics, covering variables, data types, and fundamental concepts every Python developer should know."
reading_time: 8
---

## Introduction

Welcome to the first post in my Python learning journey! In this article, we'll explore the fundamental concepts that form the foundation of Python programming. Whether you're completely new to programming or transitioning from another language, these concepts are essential.

## Why Python?

Python has become one of the most popular programming languages for several reasons:

1. **Readable Syntax** - Python code reads almost like English
2. **Versatile** - Used for web development, data science, automation, and more
3. **Large Community** - Tons of libraries and frameworks available
4. **Beginner-Friendly** - Great for learning programming concepts
5. **Industry Adoption** - Used by major tech companies worldwide

## Variables and Assignment

In Python, variables are created simply by assigning a value to a name:

```python
# Creating variables
name = "Sylwester"
age = 30
is_learning = True
height = 5.9

# Python automatically determines the type
print(type(name))  # <class 'str'>
print(type(age))  # <class 'int'>
print(type(height))  # <class 'float'>
```

### Variable Naming Conventions

Follow these conventions for readable code:

- Use lowercase with underscores (snake_case)
- Be descriptive
- Avoid single letter variables (except in loops)
- Don't use Python keywords as variable names

```python
# Good naming
user_email = "user@example.com"
total_price = 99.99
is_active = True

# Avoid
e = "user@example.com"  # Too vague
totalPrice = 99.99  # Not snake_case
class = "A"  # Python keyword
```

## Data Types

Python has several built-in data types. Let's explore the most important ones:

### Strings

```python
# String creation
message = "Hello, Python!"
multiline = """This is a
multiline string"""

# String operations
greeting = "Hello" + " " + "World"  # Concatenation
repeated = "Ha" * 3  # "HaHaHa"

# String methods
text = "python"
print(text.upper())  # "PYTHON"
print(text.capitalize())  # "Python"
```

### Numbers

```python
# Integers
count = 42
negative = -10
large_number = 1_000_000  # Use underscores for readability

# Floats
pi = 3.14159
temperature = -40.5

# Arithmetic operations
sum_result = 10 + 5  # 15
difference = 10 - 5  # 5
product = 10 * 5  # 50
division = 10 / 3  # 3.333...
floor_division = 10 // 3  # 3
modulo = 10 % 3  # 1
power = 2 ** 3  # 8
```

### Booleans

```python
# Boolean values
is_active = True
is_admin = False

# Boolean operations
print(True and False)  # False
print(True or False)  # True
print(not True)  # False

# Comparisons return booleans
print(5 > 3)  # True
print(5 == 5)  # True
print(5 != 3)  # True
```

### Lists

```python
# Creating lists
fruits = ["apple", "banana", "cherry"]
numbers = [1, 2, 3, 4, 5]
mixed = [1, "hello", 3.14, True]

# Accessing elements
print(fruits[0])  # "apple"
print(fruits[-1])  # "cherry" (last element)

# List operations
fruits.append("orange")
fruits.extend(["grape", "kiwi"])
print(len(fruits))  # 6

# Slicing
print(numbers[1:3])  # [2, 3]
print(numbers[:2])  # [1, 2]
print(numbers[2:])  # [3, 4, 5]
```

### Dictionaries

```python
# Creating dictionaries
user = {
    "name": "Sylwester",
    "age": 30,
    "email": "sylwester@example.com"
}

# Accessing values
print(user["name"])  # "Sylwester"
print(user.get("age"))  # 30

# Modifying dictionaries
user["age"] = 31
user["city"] = "New York"

# Iterating
for key, value in user.items():
    print(f"{key}: {value}")
```

## Control Flow

### If Statements

```python
age = 25

if age >= 18:
    print("You are an adult")
elif age >= 13:
    print("You are a teenager")
else:
    print("You are a child")
```

### Loops

```python
# For loop
for i in range(5):
    print(i)  # 0, 1, 2, 3, 4

# While loop
count = 0
while count < 5:
    print(count)
    count += 1

# Iterating over lists
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print(fruit)
```

## Functions

Functions allow you to reuse code and organize your programs:

```python
# Defining a function
def greet(name):
    return f"Hello, {name}!"

# Calling a function
message = greet("Sylwester")
print(message)  # "Hello, Sylwester!"

# Functions with multiple parameters
def add(a, b):
    return a + b

result = add(5, 3)  # 8

# Functions with default parameters
def describe_person(name, age=25):
    return f"{name} is {age} years old"

print(describe_person("Alice"))  # "Alice is 25 years old"
print(describe_person("Bob", 30))  # "Bob is 30 years old"
```

## Key Takeaways

1. Python uses dynamic typing - types are determined at runtime
2. Follow Python naming conventions for readable code
3. Understand the basic data types: strings, numbers, booleans, lists, and dictionaries
4. Control flow (if/else, loops) allows you to direct program execution
5. Functions are essential for organizing and reusing code

## Next Steps

Now that you understand Python fundamentals, you're ready to explore more advanced topics like:

- Object-Oriented Programming
- Exception Handling
- Working with Files
- Modules and Packages

In the next post, we'll dive deeper into **Type Hints and Modern Python Tooling**. Stay tuned!

---

**Questions or thoughts?** Feel free to reach out! Happy coding! 🐍

