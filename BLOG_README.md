# 📚 Python Learning Blog - Powered by Jekyll & GitHub Pages

A modern, responsive blog built with Jekyll and hosted on GitHub Pages. This blog documents my Python learning journey, covering fundamentals through advanced FastAPI concepts.

**Live Blog**: [https://sylwesterstocki.github.io/FastAPIProject](https://sylwesterstocki.github.io/FastAPIProject)

> For the current quick-start instructions and deployment summary, use the root [`README.md`](./README.md) as the primary guide.

## 🚀 Quick Start

### Prerequisites

- Ruby 3.2 or higher
- Bundler (`gem install bundler`)
- Git

### Setup and Run Locally

1. **Clone or navigate to the repository**:
   ```bash
   cd /Users/sylwesterstocki/Workspace/FastAPIProject
   ```

2. **Install dependencies**:
   ```bash
   bundle install
   ```

3. **Run Jekyll locally**:
   ```bash
   bundle exec jekyll serve
   ```

4. **Open in browser**:
   - Main site: `http://localhost:4000/FastAPIProject/`

The site will auto-rebuild when you modify files.

### Building for Production

```bash
JEKYLL_ENV=production bundle exec jekyll build
```

This creates an optimized `_site/` directory ready for deployment.

## 📂 Project Architecture

```
FastAPIProject/
├── _config.yml                 # Jekyll configuration
├── _layouts/                   # HTML templates
│   ├── default.html           # Base layout
│   └── post.html              # Blog post layout
├── _includes/                 # Reusable components
│   ├── header.html           # Navigation header
│   └── footer.html           # Footer
├── _posts/                    # Blog posts (organized by date)
│   ├── 2026-01-15-python-fundamentals.md
│   ├── 2026-01-22-python-type-hints.md
│   ├── 2026-02-05-async-fundamentals.md
│   └── 2026-02-12-fastapi-basics.md
├── _pages/                    # Static pages
│   ├── about.md              # About Me page
│   ├── blog.md               # Blog index
│   ├── categories.md         # Browse by category
│   └── tags.md               # Browse by tag
├── assets/                    # Static assets
│   ├── css/
│   │   └── style.css         # Main stylesheet
│   └── js/
│       └── main.js           # JavaScript utilities
├── .github/
│   └── workflows/
│       └── deploy.yml        # GitHub Actions deployment
├── Gemfile                    # Ruby dependencies
├── index.md                   # Home page
└── README.md                  # This file
```

## 📝 Blog Post Structure

Blog posts are located in the `_posts/` directory and follow Jekyll naming conventions:

### Naming Convention
```
YYYY-MM-DD-post-title-with-hyphens.md
```

Example: `2026-01-15-python-fundamentals.md`

### Front Matter (Metadata)

Every post begins with YAML front matter:

```yaml
---
layout: post                          # Use post layout
title: "Post Title"                   # Display title
date: 2026-01-15                      # Publication date (YYYY-MM-DD)
categories: [Python, Fundamentals]   # Post categories
tags: [python, basics, beginners]     # Post tags
excerpt: "Short description..."       # Preview text
reading_time: 8                       # Estimated reading time in minutes
---

## Content starts here

Your markdown content...
```

### Complete Post Example

```markdown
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

Your content here...

### Code Example

\`\`\`python
# Python code example
print("Hello, World!")
\`\`\`

## Conclusion

More content...
```

## 🎨 Theme and Customization

### Colors (CSS Variables)

Edit `assets/css/style.css` to customize colors:

```css
:root {
  --color-primary: #2c3e50;           /* Main color */
  --color-secondary: #3498db;         /* Link/accent color */
  --color-accent: #e74c3c;            /* Highlight color */
  --color-background: #ecf0f1;        /* Background */
  --color-text: #2c3e50;              /* Text color */
  /* ... more variables ... */
}
```

### Responsive Design

The blog is fully responsive and tested on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (< 768px)

Media queries are built into `style.css`:

```css
@media (max-width: 768px) {
  /* Tablet/mobile styles */
}

@media (max-width: 480px) {
  /* Small mobile styles */
}
```

## 🔧 Configuration

### `_config.yml` Settings

```yaml
title: Python Learning Journey          # Site title
description: "Blog description"         # Meta description
url: "https://sylwesterstocki.github.io/FastAPIProject"
author:
  name: Sylwester Stocki               # Author name
  email: sylwester@example.com         # Contact email

theme: minima                           # Jekyll theme
permalink: /blog/:year/:month/:day/:title/  # URL structure
```

**Important**: Update these values with your information!

## 📦 Dependencies

### Ruby Gems (in Gemfile)

- **jekyll** - Core Jekyll framework
- **jekyll-feed** - RSS feed generation
- **jekyll-sitemap** - Sitemap generation for SEO
- **jekyll-seo-tag** - SEO meta tags
- **github-pages** - GitHub Pages compatibility

Install with:
```bash
bundle install
bundle update
```

## 🚢 Deployment

### Automatic Deployment with GitHub Actions

The blog automatically deploys when you push to `main` or `master` branch.

**Workflow file**: `.github/workflows/deploy.yml`

**What it does**:
1. Checks out the code
2. Sets up Ruby 3.2
3. Installs dependencies
4. Builds Jekyll site
5. Deploys to GitHub Pages

**No additional setup needed!** Just push commits and the blog updates automatically.

### Manual Deployment Steps

1. Ensure code is committed:
   ```bash
   git add .
   git commit -m "Update blog posts"
   ```

2. Push to GitHub:
   ```bash
   git push origin main
   ```

3. GitHub Actions automatically deploys to GitHub Pages

### Verify Deployment

- Visit: `https://[username].github.io/FastAPIProject`
- Check GitHub repository → Settings → Pages

## 📋 Writing Best Practices

### Do's ✅

- **Use clear, descriptive titles** - Helps with SEO and readability
- **Add excerpts** - Summary shown in post lists
- **Use code highlighting** - Mark code blocks with language:
  ```python
  # Code here
  ```
- **Include categories and tags** - Helps readers find related posts
- **Link to related posts** - Improves user engagement
- **Use headers properly** - H2 (#) for sections, H3 (##) for subsections
- **Add images with captions** - Makes content more engaging
- **Write regularly** - Consistent publishing helps build audience

### Don'ts ❌

- Don't forget the front matter
- Don't use inconsistent date formats
- Don't leave draft posts in the `_posts/` folder (move to `_drafts/`)
- Don't hardcode URLs (use `| relative_url` filter)
- Don't forget to test locally before pushing

## 🔍 SEO Optimization

### Built-in SEO Features

- **Meta tags** - Automatically generated via `jekyll-seo-tag`
- **Sitemap** - Generated at `/sitemap.xml`
- **RSS feed** - Available at `/feed.xml`
- **Structured data** - JSON-LD for better search indexing
- **Canonical URLs** - Prevent duplicate content issues

### Optimize Individual Posts

```yaml
---
layout: post
title: "Descriptive Title for SEO"
excerpt: "Write a compelling 150-160 character description"
categories: [Python]
tags: [keywords, for, seo]
---
```

### GitHub Pages Settings

1. Go to repository Settings → Pages
2. Ensure "Source" is set to "GitHub Actions"
3. Custom domain (optional): Add CNAME file if using custom domain

## 🧪 Testing

### Local Testing

Before pushing, verify everything works locally:

```bash
# Build and serve
bundle exec jekyll serve

# Visit http://localhost:4000

# Check all links work
# Verify code formatting
# Test on different screen sizes
```

### Automated Checks

The GitHub Actions workflow includes:
- Jekyll build validation
- Ruby syntax checking
- Page artifact generation

## 🐛 Troubleshooting

### Issue: "bundle: command not found"

**Solution**: Install Bundler
```bash
gem install bundler
```

### Issue: Jekyll server won't start

**Solution**: Clear cache and try again
```bash
rm -rf .jekyll-cache _site
bundle exec jekyll serve
```

### Issue: Posts not showing up

**Check**:
1. File is in `_posts/` folder
2. Filename follows `YYYY-MM-DD-title.md` format
3. Post has front matter with `layout: post`
4. Post date is not in the future

### Issue: CSS not loading

**Solution**: Clear browser cache or use incognito mode
```bash
# Hard refresh: Cmd+Shift+R (Mac) or Ctrl+Shift+R (Windows)
```

### Issue: Images not displaying

**Solution**: Use relative paths with Jekyll filter
```markdown
![Description]({{ '/assets/images/image.jpg' | relative_url }})
```

## 📚 Resources

### Learning Resources

- [Jekyll Documentation](https://jekyllrb.com/)
- [GitHub Pages Guide](https://pages.github.com/)
- [Markdown Guide](https://www.markdownguide.org/)
- [Pydantic Docs](https://docs.pydantic.dev/)
- [FastAPI Docs](https://fastapi.tiangolo.com/)

### Useful Tools

- [Markdown Editor](https://stackedit.io/)
- [Color Picker](https://htmlcolorcodes.com/)
- [Image Compressor](https://imagecompressor.com/)
- [SEO Checker](https://www.seobility.net/)

## 📝 Content Categories

Current blog categories:

- **Python** - General Python topics
- **Fundamentals** - Core concepts
- **Tooling** - Development tools
- **Async** - Asynchronous programming
- **FastAPI** - FastAPI framework
- **APIs** - API development

Feel free to add new categories as needed!

## 🤝 Contributing

To add new content:

1. Create a new file in `_posts/` with format: `YYYY-MM-DD-title.md`
2. Add front matter with required fields
3. Write content in Markdown
4. Test locally: `bundle exec jekyll serve`
5. Commit and push
6. GitHub Actions automatically deploys

## 📄 License

This blog and all content are published under the MIT License. Feel free to fork and adapt!

## 🎯 Future Improvements

Planned enhancements:

- [ ] Search functionality (Lunr.js)
- [ ] Comments system (Disqus/Utterances)
- [ ] Social share buttons
- [ ] Reading time estimates
- [ ] Author bio cards
- [ ] Related posts suggestions
- [ ] Dark mode toggle
- [ ] Analytics integration

## 💬 Contact

- **GitHub**: [@sylwesterstocki](https://github.com/sylwesterstocki)
- **Email**: sylwester@example.com
- **LinkedIn**: [Sylwester Stocki](https://linkedin.com/in/sylwester-stocki)

---

**Happy blogging!** 🚀

*Last updated: 2026-01-15*

