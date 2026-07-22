# 🚀 Jekyll Quick Reference Guide

A quick reference for common Jekyll commands and configurations used in this blog.

## 📦 Installation & Setup

```bash
# Install Bundler (one time)
gem install bundler

# Install dependencies
bundle install

# Update all gems
bundle update

# Check for outdated gems
bundle outdated
```

## 🏃 Running the Blog

### Development Server

```bash
# Standard serve with live reload
bundle exec jekyll serve

# Serve with all posts (including drafts and future posts)
bundle exec jekyll serve --drafts --future

# Serve on specific port
bundle exec jekyll serve --port 3000

# Watch for changes (without serving)
bundle exec jekyll build --watch
```

### Building

```bash
# Build for development
bundle exec jekyll build

# Build for production (optimized)
JEKYLL_ENV=production bundle exec jekyll build

# Build with verbose output
bundle exec jekyll build --verbose

# Build and output profile data
bundle exec jekyll build --profile
```

## 📁 Directory Structure Commands

```bash
# List all posts
ls -la _posts/

# Count posts
ls _posts/ | wc -l

# Search within posts
grep -r "search term" _posts/

# Find broken links
grep -r "http://" _posts/  # Should be https://
```

## 🧹 Cleanup

```bash
# Clear Jekyll cache
rm -rf .jekyll-cache

# Clear generated site
rm -rf _site

# Clear all caches
rm -rf .jekyll-cache _site Gemfile.lock

# Start fresh
rm -rf .jekyll-cache _site && bundle exec jekyll serve
```

## 🔍 Troubleshooting Commands

```bash
# Check Jekyll version
bundle exec jekyll -v

# Validate syntax
ruby -c _config.yml  # Check YAML syntax

# Check for dependency issues
bundle check

# List available tasks
bundle exec jekyll help
```

## 📝 Post Management

### Creating Posts

```bash
# Manual creation
touch _posts/2026-03-15-new-post.md

# Using date command (macOS/Linux)
touch "_posts/$(date +%Y-%m-%d)-post-title.md"
```

### Front Matter Template

```yaml
---
layout: post
title: "Post Title"
date: 2026-03-15
categories: [Category1, Category2]
tags: [tag1, tag2]
excerpt: "Brief description"
reading_time: 10
---
```

### Draft Management

```bash
# Move post to drafts
mv _posts/2026-03-15-post.md _drafts/2026-03-15-post.md

# Publish draft
mv _drafts/2026-03-15-post.md _posts/2026-03-15-post.md
```

## 🎨 Assets Management

```bash
# Optimize images (requires ImageMagick)
convert input.jpg -quality 80 -resize 1200x output.jpg

# Create directory for images
mkdir -p assets/images

# List all assets
find assets/ -type f | sort
```

## 🔗 Liquid Template Examples

### Common Variables

```liquid
{{ site.title }}                    # Blog title
{{ site.description }}              # Blog description
{{ page.title }}                    # Current page title
{{ page.date | date: "%Y-%m-%d" }} # Formatted date
{{ page.url }}                      # Page URL
{{ content }}                       # Page content
```

### Loops and Conditionals

```liquid
# List all posts
{% for post in site.posts %}
  {{ post.title }}
{% endfor %}

# Conditional check
{% if page.categories contains 'Python' %}
  This is a Python post
{% endif %}

# Limit results
{% for post in site.posts limit: 5 %}
  {{ post.title }}
{% endfor %}
```

### Filters

```liquid
{{ post.date | date: "%B %d, %Y" }}           # Date formatting
{{ post.excerpt | strip_html | truncatewords: 20 }}  # Text truncation
{{ page.url | relative_url }}                # Relative URL
{{ post.content | number_of_words }}         # Word count
```

## 🔐 Configuration Changes

### Update Site Settings

Edit `_config.yml`:

```yaml
title: Your Blog Title
description: Your blog description
url: https://yourusername.github.io/repo
author:
  name: Your Name
  email: your@email.com
```

### Add New Category

Simply use in post front matter:

```yaml
categories: [YourNewCategory]
```

Jekyll will automatically detect it. Use in `_pages/categories.md` for organization.

## 📊 Analytics and SEO

### Verify Configuration

```bash
# Check if sitemap is generated
bundle exec jekyll build
ls -la _site/sitemap.xml

# Check feed generation
ls -la _site/feed.xml
```

### SEO Checklist

```
- [ ] Update _config.yml with correct URL
- [ ] Verify sitemap.xml is generated
- [ ] Check feed.xml for RSS
- [ ] Add meta descriptions to posts
- [ ] Use descriptive titles
- [ ] Include alt text for images
```

## 🐛 Debugging

### Enable Verbose Output

```bash
bundle exec jekyll serve --verbose

# Or with additional debug info
JEKYLL_LOG_LEVEL=debug bundle exec jekyll serve
```

### Common Error Messages

| Error | Solution |
|-------|----------|
| `Bundler could not find compatible versions` | Run `bundle update` |
| `invalid byte sequence in UTF-8` | Check file encoding (should be UTF-8) |
| `Liquid error: undefined variable` | Check variable spelling in template |
| `Port 4000 already in use` | Use `--port 3000` or kill process |
| `Post not showing` | Check filename format and future date |

## 🚀 Deployment Verification

```bash
# Check if GitHub Actions workflow exists
ls -la .github/workflows/

# Validate YAML workflow
ruby -c .github/workflows/deploy.yml

# Test build
JEKYLL_ENV=production bundle exec jekyll build

# Check build output
ls -la _site/
```

## 📚 Helpful Commands

```bash
# Show recent changes
git log --oneline -10

# Check file status
git status

# See what changed
git diff

# Preview changes before commit
git diff --staged

# View post count trend
git log --all --format=%h -- _posts/ | wc -l
```

## 🎓 Learning Resources in Terminal

```bash
# Open Jekyll documentation
# (requires Ruby docs to be installed)
ri Jekyll

# Check gem documentation
gem docs

# View installed gems
bundle show

# Show specific gem path
bundle show jekyll
```

## ⚡ Performance Profiling

```bash
# Build with profiling
bundle exec jekyll build --profile

# Analyze page generation times
# (Helps identify slow posts)
```

## 📋 Checklist Before Deployment

```bash
# 1. Check for errors
bundle exec jekyll build --verbose

# 2. Verify all posts are there
ls _posts/ | wc -l

# 3. Check for broken links (manual)
grep -r "http://" _posts/

# 4. Ensure styles load correctly
grep -r "style.css" _site/ | head -3

# 5. Commit everything
git status
git add .
git commit -m "Your message"

# 6. Push to GitHub
git push origin main

# 7. Verify GitHub Actions success
# Visit: https://github.com/yourname/repo/actions
```

## 💡 Tips and Tricks

### Create new post with template

```bash
cat > "_posts/$(date +%Y-%m-%d)-new-post.md" << 'EOF'
---
layout: post
title: "Your Title Here"
date: $(date +%Y-%m-%d)
categories: [Category]
tags: [tag1, tag2]
excerpt: "Your excerpt here"
reading_time: 10
---

Your content here...
EOF
```

### Quick rebuild

```bash
# Alias for faster development
alias jb='bundle exec jekyll build'
alias js='bundle exec jekyll serve'
alias jsd='bundle exec jekyll serve --drafts'
```

### Monitor file changes

```bash
# Watch for CSS/JS changes
watch -n 2 'ls -la assets/'

# Monitor post directory
watch 'ls _posts/ | wc -l'
```

## 🔗 Useful Links

- [Jekyll Docs](https://jekyllrb.com/)
- [Liquid Reference](https://shopify.github.io/liquid/)
- [YAML Spec](https://yaml.org/)
- [GitHub Pages Docs](https://docs.github.com/en/pages)
- [Markdown Guide](https://www.markdownguide.org/)

---

**Pro Tip**: Bookmark this document and refer to it regularly during development! 📚

