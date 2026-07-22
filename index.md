---
layout: default
title: Home
permalink: /
---

<div class="hero">
    <h1>Welcome to My Python Learning Journey</h1>
    <p>Exploring Python, FastAPI, async programming, and building modern APIs</p>
    <a href="{{ '/blog/' | relative_url }}" class="btn btn-secondary" style="margin-top: 1rem;">Read the Blog</a>
</div>

<section class="blog-preview">
    <h2>Latest Posts</h2>
    <ul class="post-list">
        {% for post in site.posts limit: 5 %}
            <li class="post-item">
                <a href="{{ post.url | relative_url }}">
                    <h3 class="post-title">{{ post.title }}</h3>
                    <div class="post-meta">
                        <time datetime="{{ post.date | date_to_xmlschema }}">
                            {{ post.date | date: "%B %d, %Y" }}
                        </time>
                        {% if post.reading_time %}
                        <span class="reading-time">{{ post.reading_time }} min read</span>
                        {% endif %}
                    </div>
                    {% if post.excerpt %}
                    <p class="post-excerpt">{{ post.excerpt | strip_html | truncatewords: 30 }}</p>
                    {% endif %}
                </a>
            </li>
        {% endfor %}
    </ul>
    
    {% if site.posts.size > 5 %}
    <a href="{{ '/blog/' | relative_url }}" class="btn btn-primary" style="margin-top: 2rem;">View All Posts</a>
    {% endif %}
</section>

<section class="about-preview card" style="margin-top: 3rem;">
    <h2>About This Blog</h2>
    <p>
        This blog documents my journey learning Python programming, with a focus on:
    </p>
    <ul>
        <li><strong>Python Fundamentals</strong> - Core concepts and best practices</li>
        <li><strong>Type Hints & Tooling</strong> - Modern Python development</li>
        <li><strong>Async Programming</strong> - Building concurrent applications</li>
        <li><strong>FastAPI</strong> - Creating modern, fast APIs</li>
        <li><strong>Database Integration</strong> - Working with data persistence</li>
        <li><strong>Testing & Deployment</strong> - Production-ready applications</li>
    </ul>
    <a href="{{ '/about/' | relative_url }}" class="btn btn-primary">Learn More About Me</a>
</section>

<section class="learning-path card" style="margin-top: 3rem;">
    <h2>Learning Path</h2>
    <p>
        The blog follows a lesson-driven path from Python basics to production-ready FastAPI practices.
    </p>
    <ol>
        <li><a href="{{ '/blog/2026/01/15/python-fundamentals/' | relative_url }}">Python Fundamentals</a></li>
        <li><a href="{{ '/blog/2026/01/22/python-type-hints/' | relative_url }}">Type Hints and Tooling</a></li>
        <li><a href="{{ '/blog/2026/01/29/project-structure-and-environments/' | relative_url }}">Project Structure and Environments</a></li>
        <li><a href="{{ '/blog/2026/02/05/async-fundamentals/' | relative_url }}">Asyncio Fundamentals</a></li>
        <li><a href="{{ '/blog/2026/02/09/async-patterns-for-api-services/' | relative_url }}">Async Patterns for API Services</a></li>
        <li><a href="{{ '/blog/2026/02/12/fastapi-basics/' | relative_url }}">FastAPI Basics</a></li>
        <li><a href="{{ '/blog/2026/02/19/pydantic-models-and-validation/' | relative_url }}">Pydantic Models and Validation</a></li>
        <li><a href="{{ '/blog/2026/02/26/fastapi-dependencies-auth-and-middleware/' | relative_url }}">Dependencies, Auth, and Middleware</a></li>
        <li><a href="{{ '/blog/2026/03/05/database-integration-with-fastapi/' | relative_url }}">Database Integration</a></li>
        <li><a href="{{ '/blog/2026/03/12/testing-deployment-and-observability/' | relative_url }}">Testing, Deployment, and Observability</a></li>
    </ol>
</section>

<style>
.blog-preview {
    margin: 3rem 0;
}

.about-preview {
    margin-top: 3rem;
}

.learning-path {
    margin-top: 3rem;
}

.reading-time {
    font-size: 0.9em;
    color: var(--color-text-light);
}
</style>

