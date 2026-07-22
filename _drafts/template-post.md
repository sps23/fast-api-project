---
layout: post
title: "DRAFT: Template for Writing Blog Posts"
date: 2026-03-20
categories: [Template, Guide]
tags: [template, blog-writing, draft]
excerpt: "This is a template post showing best practices for writing blog posts. Move this file to _posts when ready to publish."
reading_time: 5
---

> **Note**: This is a draft post. Draft posts in the `_drafts/` folder are not published. Move to `_posts/` with proper date naming to publish.

## Introduction

Start with a compelling introduction that:
- Explains what readers will learn
- Sets expectations
- Engages the reader

## Section 1: Main Topic

### Subsection 1.1

Explain key concepts clearly. Use:

- **Bold** for emphasis
- *Italic* for definitions
- `code` for technical terms
- Lists for multiple points

### Subsection 1.2

You can have multiple subsections per section.

## Code Examples

Always include practical, runnable examples:

```python
# Example: Simple Python function
def greet(name: str) -> str:
    """Greet someone by name."""
    return f"Hello, {name}!"

# Usage
result = greet("Alice")
print(result)  # Output: Hello, Alice!
```

### Code Best Practices

- Include comments explaining code
- Show expected output
- Keep examples concise
- Test code before posting

## Section 2: Advanced Concepts

Build on basic concepts with more advanced material.

### Key Points

1. First point with details
2. Second point with details
3. Third point with details

> **Pro Tip**: Use blockquotes to highlight important information.

## Common Pitfalls to Avoid

```python
# ❌ WRONG - Don't do this
bad_code = "example"

# ✅ CORRECT - Do this instead
good_code = "example"
```

## Best Practices

1. Always test your examples
2. Include relevant links
3. Write for beginners and experts
4. Use clear, concise language
5. Organize with headers

## Summary and Key Takeaways

Summarize the main points:

1. **First key takeaway**
2. **Second key takeaway**
3. **Third key takeaway**

## Next Steps

Suggest what readers should do next:

- Read related posts
- Implement what you learned
- Explore advanced topics

## Resources

- [Link to resource 1](https://example.com)
- [Link to resource 2](https://example.com)
- [Link to resource 3](https://example.com)

---

**Questions or feedback?** Let me know in the comments!

---

## Publishing Instructions

To publish this draft:

1. Update the date to today's date
2. Rename file: `YYYY-MM-DD-your-title.md`
3. Move to `_posts/` folder
4. Test locally: `bundle exec jekyll serve`
5. Commit and push to GitHub

Example:
```bash
mv _drafts/your-template.md _posts/2026-03-20-your-actual-post.md
```

---

Happy writing! 📝

