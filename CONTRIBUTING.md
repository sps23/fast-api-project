# Contributing to the Blog

Thank you for your interest in contributing to this blog! This guide will help you understand how to contribute new content and improvements.

## 📝 Writing a New Blog Post

### Step-by-Step Guide

1. **Create a new file** in the `_posts/` directory with the naming format:
   ```
   YYYY-MM-DD-post-title-with-hyphens.md
   ```
   Example: `2026-03-15-my-new-post.md`

2. **Add front matter** at the top of the file:
   ```yaml
   ---
   layout: post
   title: "Your Post Title"
   date: 2026-03-15
   categories: [Category1, Category2]
   tags: [tag1, tag2, tag3]
   excerpt: "A brief summary of your post (under 160 characters)"
   reading_time: 10
   ---
   ```

3. **Write your content** in Markdown below the front matter:
   ```markdown
   ## Section Heading

   Your content here...

   ### Subsection

   More content...

   \`\`\`python
   # Code example
   print("Hello, World!")
   \`\`\`
   ```

4. **Test locally**:
   ```bash
   bundle exec jekyll serve
   ```
   Visit `http://localhost:4000` and verify your post looks good.

5. **Commit and push**:
   ```bash
   git add _posts/2026-03-15-my-new-post.md
   git commit -m "Add blog post: My New Post"
   git push origin main
   ```

## ✍️ Content Guidelines

### Best Practices

- **Write clearly** - Use simple language and avoid jargon where possible
- **Structure well** - Use headers (H2, H3) to organize content
- **Include examples** - Code snippets should be practical and runnable
- **Proofread** - Check for typos and grammar
- **Link appropriately** - Reference related posts and external resources
- **Use images** - Visuals help break up text (optional but recommended)
- **Add excerpts** - A compelling summary encourages readers to click

### Content Categories

Choose appropriate categories:
- **Python** - Python language topics
- **Fundamentals** - Core concepts and basics
- **Tooling** - Development tools and setup
- **Async** - Asynchronous programming
- **FastAPI** - FastAPI framework
- **APIs** - API development and design
- **Testing** - Testing strategies
- **Deployment** - Deployment and DevOps

### Tagging Guidelines

Tags should be lowercase and descriptive. Examples:
- `python`, `fastapi`, `async-await`
- `best-practices`, `security`, `performance`
- `tutorial`, `debugging`, `configuration`

## 🖼️ Adding Images

1. Create an `assets/images/` directory if it doesn't exist
2. Add your image file
3. Reference in your post:
   ```markdown
   ![Description]({{ '/assets/images/image.jpg' | relative_url }})
   ```

## 💻 Code Examples

### Python Code Blocks

```markdown
\`\`\`python
def greet(name: str) -> str:
    return f"Hello, {name}!"

result = greet("World")
print(result)
\`\`\`
```

### Other Languages

```markdown
\`\`\`javascript
console.log("Hello, JavaScript!");
\`\`\`

\`\`\`bash
pip install fastapi
\`\`\`

\`\`\`yaml
name: Deploy
on: push
\`\`\`
```

## 🔗 Internal Links

Link to other posts using relative URLs:

```markdown
[Read more about Python]({{ '/blog/2026/01/15/python-fundamentals/' | relative_url }})
```

Or simply:
```markdown
[About page]({{ '/about/' | relative_url }})
```

## 📋 Markdown Formatting

### Headers

```markdown
# H1 (don't use - reserved for page title)
## H2 (section heading)
### H3 (subsection)
#### H4 (sub-subsection)
```

### Lists

```markdown
- Item 1
- Item 2
  - Nested item 2.1
  - Nested item 2.2
- Item 3

1. First item
2. Second item
3. Third item
```

### Emphasis

```markdown
*italic* or _italic_
**bold** or __bold__
***bold italic*** or ___bold italic___
`inline code`
~~strikethrough~~
```

### Blockquotes

```markdown
> This is a blockquote
> 
> It can span multiple lines

> Nested blockquote
>> Second level
```

### Tables

```markdown
| Header 1 | Header 2 |
|----------|----------|
| Cell 1   | Cell 2   |
| Cell 3   | Cell 4   |
```

## 🧪 Testing Your Post

Before submitting:

1. **Build locally**:
   ```bash
   bundle exec jekyll serve
   ```

2. **Verify**:
   - [ ] Post appears in blog index
   - [ ] Post URL is correct (date and title)
   - [ ] All links work
   - [ ] Code blocks are formatted correctly
   - [ ] Images display properly
   - [ ] On mobile, content is readable
   - [ ] No typos or grammar errors

3. **Check meta information**:
   - [ ] Title is descriptive
   - [ ] Excerpt is compelling
   - [ ] Categories are accurate
   - [ ] Tags are relevant
   - [ ] Reading time is reasonable

## 🐛 Reporting Issues

Found a bug or have a suggestion?

1. **Check existing issues** - Maybe someone already reported it
2. **Create a new issue** on GitHub with:
   - Clear title describing the problem
   - Steps to reproduce (if applicable)
   - Expected vs. actual behavior
   - Screenshots (if visual)
   - Your environment (OS, browser, etc.)

## 🎨 Suggesting Changes

Want to improve the blog design or structure?

1. **Discuss first** - Create an issue or discussion
2. **Get feedback** - Wait for response before making changes
3. **Create a PR** - Follow the process below

## 🔄 Making Other Changes

For CSS, JavaScript, or template changes:

1. **Create a branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make changes** and test thoroughly

3. **Commit with clear messages**:
   ```bash
   git commit -m "Describe your changes clearly"
   ```

4. **Push your branch**:
   ```bash
   git push origin feature/your-feature-name
   ```

5. **Create a Pull Request** on GitHub

## 📐 File Organization

Keep the repository organized:

```
_posts/             # Blog posts only
_pages/             # Static pages (about, blog index, etc.)
_layouts/           # HTML templates
_includes/          # Reusable template components
assets/css/         # Stylesheets
assets/js/          # JavaScript
assets/images/      # Images (if used)
```

## ✅ Checklist Before Pushing

- [ ] File is in correct directory
- [ ] Filename follows naming convention (YYYY-MM-DD-title.md)
- [ ] Front matter is complete and valid YAML
- [ ] Content is well-organized with headers
- [ ] Code blocks are properly formatted
- [ ] No broken links
- [ ] Spelling and grammar checked
- [ ] Tested locally: `bundle exec jekyll serve`
- [ ] Images are optimized (if applicable)
- [ ] Commit message is descriptive

## 🚀 Publishing

Once your changes are committed and pushed:

1. GitHub Actions automatically:
   - Builds the Jekyll site
   - Checks for errors
   - Deploys to GitHub Pages

2. Changes appear at: `https://sylwesterstocki.github.io/FastAPIProject`

3. Usually live within 1-5 minutes

## 📚 Resources

- [Markdown Guide](https://www.markdownguide.org/)
- [Jekyll Documentation](https://jekyllrb.com/docs/)
- [YAML Syntax](https://yaml.org/spec/1.2/spec.html)
- [GitHub Flavored Markdown](https://docs.github.com/en/get-started/writing-on-github)

## 🤝 Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Focus on content quality
- Help others improve their contributions
- Report any inappropriate behavior

## 📞 Questions?

- Check the BLOG_README.md for setup instructions
- Review ARCHITECTURE.md for technical details
- Open an issue on GitHub
- Email: sylwester@example.com

---

**Thank you for contributing!** Your help makes this blog better for everyone. 🚀

