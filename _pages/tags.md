---
layout: default
title: Tags
permalink: /tags/
---

# Blog Tags

Browse all blog posts by tag.

{% assign tags = site.posts | map: "tags" | join: "," | split: "," | uniq | sort %}

{% for tag in tags %}
    {% if tag != "" %}
    <section id="{{ tag }}">
        <h2>{{ tag }}</h2>
        <ul class="post-list">
            {% for post in site.posts %}
                {% if post.tags contains tag %}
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

.tag-cloud {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
    margin-bottom: 2rem;
}

.tag-cloud a {
    display: inline-block;
    padding: 0.5rem 1rem;
    background-color: var(--color-secondary);
    color: white;
    border-radius: var(--border-radius);
    text-decoration: none;
    transition: all 150ms ease-in-out;
}

.tag-cloud a:hover {
    background-color: var(--color-secondary-dark);
    transform: translateY(-2px);
}
</style>

