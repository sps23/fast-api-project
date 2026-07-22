# Python Learning Blog with Jekyll and GitHub Pages

This repository contains a GitHub Pages blog that publishes a Python and FastAPI learning series using **Jekyll**.

The site is designed as a **GitHub Pages project site** and is deployed with the **official GitHub Pages Actions workflow**.

## Checklist

- [x] Jekyll blog structure
- [x] responsive welcome page
- [x] reusable blog post layout and styling
- [x] dated blog posts under `_posts/`
- [x] category and tag archive pages
- [x] GitHub Pages deployment workflow
- [x] local build instructions
- [x] architecture documentation

## Local development

### Prerequisites

- Ruby 3.3+ recommended
- Bundler

### Install dependencies

```bash
cd /Users/sylwesterstocki/Workspace/FastAPIProject
bundle install
```

### Run locally

```bash
bundle exec jekyll serve
```

Open:

- `http://127.0.0.1:4000/FastAPIProject/`
- or `http://localhost:4000/FastAPIProject/`

Because this is configured as a GitHub Pages **project site**, the local URL includes the repository base path.

### Production build

```bash
JEKYLL_ENV=production bundle exec jekyll build
```

The generated site is written to `_site/`.

## Project structure

```text
FastAPIProject/
├── .github/workflows/deploy.yml   # GitHub Pages build and deploy workflow
├── _config.yml                    # Jekyll configuration
├── _includes/                     # shared header/footer partials
├── _layouts/                      # default and post templates
├── _pages/                        # about, blog archive, categories, tags
├── _posts/                        # dated blog posts
├── assets/css/style.css           # responsive styling
├── assets/js/main.js              # mobile nav and small UI helpers
├── lessons/                       # original lesson outlines
├── ARCHITECTURE.md                # architecture details
└── README.md                      # this file
```

## Writing a new post

Create a file in `_posts/` using the standard Jekyll naming convention:

```text
YYYY-MM-DD-title-with-hyphens.md
```

Example front matter:

```yaml
---
layout: post
title: "My New Lesson Post"
date: 2026-07-22
categories: [Python, FastAPI]
tags: [python, example]
excerpt: "Short summary shown in listings."
reading_time: 6
---
```

## Deployment

This project uses the official GitHub Pages mechanism:

- `actions/configure-pages`
- `actions/jekyll-build-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

On push to `main` or `master`, GitHub Actions builds the site and deploys it to GitHub Pages.

### Required GitHub setting

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

## Architecture summary

Content flow:

1. Lesson or blog content is written in Markdown under `_posts/`.
2. Jekyll renders Markdown through `_layouts/default.html` and `_layouts/post.html`.
3. Shared pieces come from `_includes/`.
4. Static assets are served from `assets/`.
5. The workflow in `.github/workflows/deploy.yml` builds `_site/` and deploys it to GitHub Pages.

For a fuller breakdown, read [`ARCHITECTURE.md`](./ARCHITECTURE.md).

## Notes

- `baseurl` is set to `/FastAPIProject` for project-site hosting.
- Navigation links use Jekyll's `relative_url` filter so they work both locally and on GitHub Pages.
- Archive pages group posts by publication date, and posts can also be browsed by category and tag.

