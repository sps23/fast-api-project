---
layout: default
title: Categories
permalink: /categories/
---

# Blog Categories

Browse all blog posts by category.

{% assign categories = site.posts | map: "categories" | join: "," | split: "," | uniq | sort %}

{% for category in categories %}
    {% if category != "" %}
    <section id="{{ category }}">
        <h2>{{ category }}</h2>
        <ul class="post-list">
            {% for post in site.posts %}
                {% if post.categories contains category %}
                <li class="post-item">
                    <a href="{{ post.url | relative_url }}">
                        <h3 class="post-title">{{ post.title }}</h3>
                        <div class="post-meta">
                            <time datetime="{{ post.date | date_to_xmlschema }}">{{ post.date | date: "%B %d, %Y" }}</time>
                        </div>
                        {% if post.excerpt %}
                        <p class="post-excerpt">{{ post.excerpt | strip_html | truncatewords: 20 }}</p>
                        {% endif %}
                    </a>
                </li>
                {% endif %}
            {% endfor %}
        </ul>
    </section>
    {% endif %}
{% endfor %}

<style>
section {
    margin-bottom: 3rem;
}

section h2 {
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-secondary);
}
</style>

