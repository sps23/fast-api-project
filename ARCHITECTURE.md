# 🏗️ Blog Architecture Documentation

This document provides a comprehensive overview of the blog's architecture, design decisions, and how different components work together.

## 📐 System Overview

```
┌─────────────────────────────────────────────┐
│         GitHub Repository (main branch)     │
│  (Markdown posts, config, templates, CSS)   │
└──────────────┬──────────────────────────────┘
               │ Push commit
               ▼
┌─────────────────────────────────────────────┐
│      GitHub Actions Workflow                │
│  (Triggered on push to main/master)         │
│  - Configure GitHub Pages                   │
│  - Build Jekyll site with official action   │
│  - Upload artifact                          │
└──────────────┬──────────────────────────────┘
               │ Deploy
               ▼
┌─────────────────────────────────────────────┐
│        GitHub Pages environment             │
│  (Static HTML, CSS, JS - generated)         │
└──────────────┬──────────────────────────────┘
               │ HTTP
               ▼
┌─────────────────────────────────────────────┐
│    User's Browser                           │
│  https://user.github.io/repo-name/          │
└─────────────────────────────────────────────┘
```

## 🔄 Content Flow

```
Author writes post
         │
         ▼
_posts/YYYY-MM-DD-title.md (Markdown + Front Matter)
         │
         ▼
Jekyll processes Markdown
         │
    ┌────┴────┐
    │ Content │
    └────┬────┘
         │
    ┌────▼────────────────┐
    │ Templates            │
    │ - default.html       │
    │ - post.html          │
    │ - includes/*         │
    └────┬────────────────┘
         │
    ┌────▼────────────────┐
    │ Assets               │
    │ - css/style.css      │
    │ - js/main.js         │
    └────┬────────────────┘
         │
         ▼
_site/blog/YYYY/MM/DD/title/index.html (Static HTML)
```

## 📁 Directory Structure Explained

### Root Level

```
FastAPIProject/
├── _config.yml              # Jekyll configuration (site settings, plugins)
├── Gemfile                  # Ruby dependencies (Jekyll, plugins, theme)
├── index.md                 # Home page (renders as /)
├── BLOG_README.md          # Blog documentation and setup guide
└── ARCHITECTURE.md         # This file
```

### `_layouts/` - Templates

HTML templates that define page structure. Jekyll renders Markdown content into these templates.

```
_layouts/
├── default.html            # Base template (all pages inherit from this)
│   ├── Doctype and head (meta, CSS, SEO)
│   ├── header (navigation)
│   ├── main content area
│   └── footer
│
└── post.html              # Blog post template (extends default)
    ├── Article header (title, date, metadata)
    ├── Post content
    └── Navigation (prev/next posts)
```

**Template Inheritance**:
```
default.html (base)
    ↑
    └── post.html (blog posts)
    └── home (index.md)
    └── pages (_pages/*.md)
```

### `_includes/` - Reusable Components

Partial HTML files included in templates:

```
_includes/
├── header.html            # Navigation bar with mobile menu toggle
├── footer.html            # Footer with links and metadata
└── (future: comments, sidebar, related-posts)
```

### `_posts/` - Blog Content

Markdown files for blog posts, organized by publication date:

```
_posts/
├── 2026-01-15-python-fundamentals.md
├── 2026-01-22-python-type-hints.md
├── 2026-02-05-async-fundamentals.md
└── 2026-02-12-fastapi-basics.md

Structure of each post:
---
layout: post
title: "Post Title"
date: YYYY-MM-DD
categories: [Category1, Category2]
tags: [tag1, tag2, tag3]
excerpt: "Short summary"
reading_time: N
---

# Content starts here
Markdown content...
```

**Jekyll Permalink**: Files are converted to URLs following the pattern in `_config.yml`:
```
_posts/2026-01-15-python-fundamentals.md
    ↓
_site/blog/2026/01/15/python-fundamentals/index.html
    ↓
https://user.github.io/repo/blog/2026/01/15/python-fundamentals/
```

### `_pages/` - Static Pages

Non-blog pages (About, Categories, Tags):

```
_pages/
├── about.md               # About the author
├── blog.md               # Blog index (lists all posts by date/month/year)
├── categories.md         # Browse posts by category
└── tags.md              # Browse posts by tag
```

### `assets/` - Static Assets

CSS, JavaScript, and images:

```
assets/
├── css/
│   └── style.css        # Main stylesheet (880+ lines)
│       ├── CSS variables (colors, spacing, fonts)
│       ├── Typography (headings, links, code)
│       ├── Components (card, button, hero, sidebar)
│       ├── Utilities (flex, grid, spacing)
│       └── Media queries (responsive design)
│
└── js/
    └── main.js          # JavaScript functionality
        ├── Mobile menu toggle
        ├── Code copy button
        ├── Smooth scrolling
        └── Link handling
```

### `.github/workflows/` - Deployment

GitHub Actions configuration:

```
.github/workflows/
└── deploy.yml          # Automated deployment workflow
    ├── Build job
    │   ├── Checkout code
    │   ├── Setup Ruby
    │   ├── Install gems
    │   └── Build Jekyll
    │
    └── Deploy job
        └── Upload to GitHub Pages
```

## 🎨 Styling Architecture

### CSS Organization

The stylesheet (`assets/css/style.css`) is organized in sections:

```css
/* 1. CSS Variables (Custom Properties) */
:root {
  --color-primary: #2c3e50;
  --color-secondary: #3498db;
  /* ... */
}

/* 2. Base Styles */
* { /* Reset */ }
html { /* Base */ }
body { /* Typography */ }

/* 3. Typography */
h1, h2, h3 { /* Headings */ }
a { /* Links */ }
code { /* Inline code */ }
pre { /* Code blocks */ }

/* 4. Layout */
.container { /* Fixed width */ }
.grid { /* Grid system */ }

/* 5. Components */
.card { /* Card component */ }
.btn { /* Buttons */ }
.hero { /* Hero section */ }

/* 6. Utilities */
.text-center { /* Text alignment */ }
.flex { /* Flexbox */ }

/* 7. Responsive Design */
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }

/* 8. Animations */
@keyframes fadeIn { /* Animations */ }
```

### Design System

**Color Palette**:
- Primary: `#2c3e50` (dark blue-gray)
- Secondary: `#3498db` (bright blue - accents)
- Background: `#ecf0f1` (light gray)
- Text: `#2c3e50` (dark)

**Spacing Scale** (based on CSS variables):
- xs: 0.25rem
- sm: 0.5rem
- md: 1rem (base)
- lg: 1.5rem
- xl: 2rem
- 2xl: 3rem

**Typography**:
- Family: System fonts with fallback to -apple-system
- Size: rem-based (responsive to root font-size)
- Mono: "Courier New" for code

### Responsive Breakpoints

```css
/* Desktop-first approach */
/* Default styles (desktop) */

@media (max-width: 768px) {
  /* Tablets and small desktops */
  /* Adjust grid, padding, font-size */
}

@media (max-width: 480px) {
  /* Mobile phones */
  /* Stack elements, reduce spacing */
}
```

## 🔍 Template Processing

### How Jekyll Renders a Blog Post

1. **Source**: `_posts/2026-01-15-python-fundamentals.md`

2. **Front Matter Parsing**:
   ```yaml
   layout: post
   title: "Getting Started with Python Fundamentals"
   date: 2026-01-15
   categories: [Python, Fundamentals]
   ```

3. **Markdown to HTML**: Jekyll converts Markdown to HTML

4. **Layout Application**: Content is inserted into `_layouts/post.html`

5. **Includes Insertion**: Templates include header, footer, etc.

6. **Liquid Processing**: Templating language processes variables:
   ```liquid
   {{ page.title }}              # Post title
   {{ page.date | date: "..." }} # Formatted date
   {% for post in site.posts %}  # Loop through posts
   {{ content }}                 # Post content
   ```

7. **Output**: Final HTML file created at:
   ```
   _site/blog/2026/01/15/python-fundamentals/index.html
   ```

### Liquid Template Examples

Common Liquid syntax used throughout templates:

```liquid
{# Display variables #}
{{ page.title }}
{{ site.author.name }}

{# Apply filters #}
{{ post.date | date: "%B %d, %Y" }}
{{ post.excerpt | strip_html | truncatewords: 30 }}

{# Conditionals #}
{% if page.image %}
  <img src="{{ page.image }}" alt="{{ page.title }}">
{% endif %}

{# Loops #}
{% for post in site.posts limit: 5 %}
  <a href="{{ post.url }}">{{ post.title }}</a>
{% endfor %}

{# Relative URLs #}
{{ '/about/' | relative_url }}  # Handles baseurl correctly
```

## 🚀 Deployment Pipeline

### GitHub Actions Workflow (`deploy.yml`)

```yaml
name: Deploy Blog to GitHub Pages

on:
  push:
    branches: [main, master]  # Trigger on push
  pull_request:
    branches: [main, master]  # Also run on PRs (but don't deploy)

jobs:
  build:                       # Build job
    runs-on: ubuntu-latest     # Run on GitHub's Ubuntu container
    
    steps:
      - uses: actions/checkout@v4
      - uses: actions/configure-pages@v5
      - uses: actions/jekyll-build-pages@v1
      - uses: actions/upload-pages-artifact@v3
  
  deploy:                      # Deploy job (only on push)
    if: github.event_name == 'push'
    needs: build               # Depends on build job
    uses: actions/deploy-pages@v4
```

**Workflow Execution**:
1. Code pushed to GitHub
2. GitHub Actions triggers workflow
3. Build job: Compiles Jekyll
4. If push (not PR): Deploy job publishes the Pages artifact
5. GitHub Pages serves new site

### Build Output

After `bundle exec jekyll build`:

```
_site/                          # Generated static site
├── index.html                  # Home page
├── assets/
│   ├── css/style.css          # Compiled CSS
│   └── js/main.js             # JavaScript
├── blog/
│   ├── 2026/
│   │   ├── 01/
│   │   │   ├── 15/
│   │   │   │   └── python-fundamentals/index.html
│   │   │   └── 22/
│   │   │       └── python-type-hints/index.html
│   │   └── 02/
│   │       ├── 05/async-fundamentals/index.html
│   │       └── 12/fastapi-basics/index.html
├── about/index.html
├── categories/index.html
├── tags/index.html
├── feed.xml                   # RSS feed
└── sitemap.xml               # SEO sitemap
```

## 🔌 Plugins

### Enabled Jekyll Plugins

From `Gemfile` and `_config.yml`:

```yaml
plugins:
  - jekyll-feed          # Generates RSS feed at /feed.xml
  - jekyll-sitemap       # Generates sitemap.xml for SEO
  - jekyll-seo-tag       # Adds SEO meta tags to pages
```

### Plugin Functionality

- **jekyll-feed**: Creates XML feed for RSS readers
- **jekyll-sitemap**: Automatically generates sitemap for search engines
- **jekyll-seo-tag**: Adds Open Graph, Twitter cards, schema.org tags

## 🛡️ Security Considerations

### GitHub Pages Security

- Content served over HTTPS (automatic with GitHub Pages)
- No executable code (static only)
- Automatic security updates via GitHub

### Best Practices

- Keep Gemfile dependencies updated: `bundle update`
- Use `.gitignore` to exclude sensitive files
- Never commit API keys or secrets
- Review GitHub Actions permissions

## 🎯 Performance Optimization

### Current Optimizations

1. **CSS**: Minification possible with plugins
2. **Images**: Use optimized formats (PNG, WebP)
3. **Caching**: GitHub Pages sets long cache headers
4. **CDN**: GitHub Pages uses global CDN

### Future Optimizations

- Image lazy loading
- CSS purging (remove unused styles)
- Minification pipeline
- Asset versioning for cache busting

## 📊 SEO Structure

### Built-in SEO Features

1. **Metadata**: Site title, description, author
2. **Structured Data**: JSON-LD schema.org markup
3. **Open Graph**: Social media sharing
4. **Sitemap**: `sitemap.xml` for search engines
5. **RSS Feed**: `feed.xml` for subscribers
6. **Canonical URLs**: Prevent duplicate content

### Improving SEO

- Use descriptive titles and excerpts
- Include keywords in categories and tags
- Write quality content
- Internal linking between posts
- Add alt text to images

## 🧪 Development Workflow

### Local Development

```bash
# 1. Setup
bundle install

# 2. Development server
bundle exec jekyll serve

# 3. Testing
# - Visit http://localhost:4000
# - Check all links work
# - Test mobile view (DevTools)
# - Validate CSS

# 4. Before pushing
# - Spellcheck
# - Verify all images load
# - Test code snippets

# 5. Commit and push
git add .
git commit -m "Add new blog post"
git push origin main
```

### Continuous Deployment

```
Local Changes
    ↓
git push
    ↓
GitHub Actions Build
    ↓
Build Success?
    ├─ Yes → Deploy to GitHub Pages
    └─ No  → Notify user
    ↓
Site Updated
    ↓
User visits blog
```

## 📈 Future Architecture Improvements

### Potential Enhancements

1. **Search**: Add Lunr.js for full-text search
2. **Comments**: Integrate Utterances or Disqus
3. **Analytics**: Add Google Analytics or Plausible
4. **Dark Mode**: JavaScript theme toggle
5. **Newsletter**: Email subscription integration
6. **Social**: Share buttons for posts
7. **Related Posts**: Algorithm to suggest similar posts
8. **Author Pages**: Individual pages for multiple authors

### Scaling Considerations

- Current setup works well for 100+ posts
- Pagination implemented for blog index
- Consider caching for very large sites
- CDN already provided by GitHub Pages

## 🔗 External Dependencies

### Runtime Dependencies

- **Ruby**: Language runtime
- **Jekyll**: Site generator
- **kramdown**: Markdown processor
- **Minima**: Default theme

### Build-time Dependencies

- **GitHub Actions**: Orchestration
- **Ruby 3.2+**: Runtime environment
- **Bundler**: Dependency management

### No Runtime JavaScript Libraries

- No jQuery, React, Vue, etc.
- Vanilla JavaScript for minimal dependencies
- Fast load times, no external requests (except GitHub Pages CDN)

## 🎓 Learning Architecture

This project demonstrates best practices for:

- **Static Site Generation**: Jekyll workflow
- **Version Control**: Git and GitHub
- **CI/CD**: GitHub Actions automation
- **Front-end**: HTML, CSS, responsive design
- **Templating**: Liquid template language
- **SEO**: Structured data and metadata
- **DevOps**: Deployment pipelines

---

**For questions about the architecture, refer to BLOG_README.md for user documentation.**

