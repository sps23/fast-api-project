---
layout: default
title: Blog
permalink: /blog/
---

# All Blog Posts

<div class="blog-archive">
    {% assign posts_by_year = site.posts | group_by_exp: "post", "post.date | date: '%Y'" | sort: "name" | reverse %}
    
    {% for year in posts_by_year %}
    <section class="year-section">
        <h2 class="year-header">{{ year.name }}</h2>
        
        {% assign posts_by_month = year.items | group_by_exp: "post", "post.date | date: '%B'" %}
        
        {% for month_group in posts_by_month %}
        <div class="month-section">
            <h3 class="month-header">{{ month_group.name }}</h3>
            <ul class="post-list">
                {% for post in month_group.items %}
                <li class="post-item">
                    <a href="{{ post.url | relative_url }}">
                        <div class="flex-between">
                            <h4 class="post-title">{{ post.title }}</h4>
                            <time class="post-date" datetime="{{ post.date | date_to_xmlschema }}">
                                {{ post.date | date: "%d" }}
                            </time>
                        </div>
                        {% if post.excerpt %}
                        <p class="post-excerpt">{{ post.excerpt | strip_html | truncatewords: 20 }}</p>
                        {% endif %}
                        {% if post.categories or post.tags %}
                        <div class="post-meta">
                            {% if post.categories %}
                                <span class="categories">
                                    {% for cat in post.categories %}
                                        <a href="{{ '/categories/#' | append: cat | relative_url }}" class="category-badge">{{ cat }}</a>
                                    {% endfor %}
                                </span>
                            {% endif %}
                        </div>
                        {% endif %}
                    </a>
                </li>
                {% endfor %}
            </ul>
        </div>
        {% endfor %}
    </section>
    {% endfor %}
    
    {% if site.posts.size == 0 %}
    <div class="alert alert-info">
        <p>No posts yet. Check back soon!</p>
    </div>
    {% endif %}
</div>

<style>
.blog-archive {
    margin: 2rem 0;
}

.year-section {
    margin-bottom: 3rem;
}

.year-header {
    font-size: 2rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-secondary);
    margin-bottom: 2rem;
}

.month-section {
    margin-bottom: 2rem;
    padding-left: 1rem;
}

.month-header {
    font-size: 1.25rem;
    color: var(--color-text-light);
    margin-bottom: 1rem;
    padding-left: 1rem;
    border-left: 3px solid var(--color-secondary);
}

.post-item .flex-between {
    align-items: flex-start;
    gap: 1rem;
}

.post-date {
    font-weight: 600;
    color: var(--color-secondary);
    white-space: nowrap;
    flex-shrink: 0;
}

.category-badge {
    display: inline-block;
    background-color: var(--color-secondary);
    color: white;
    padding: 0.25rem 0.5rem;
    border-radius: 0.25rem;
    font-size: 0.85rem;
    margin-right: 0.5rem;
    text-decoration: none;
    transition: background-color var(--transition-fast);
}

.category-badge:hover {
    background-color: var(--color-secondary-dark);
}

@media (max-width: 768px) {
    .month-section {
        padding-left: 0;
    }
    
    .month-header {
        padding-left: 0;
        border-left: none;
        border-top: 2px solid var(--color-secondary);
        padding-top: 1rem;
        margin-top: 1rem;
    }
    
    .post-item .flex-between {
        flex-direction: column;
    }
}
</style>

