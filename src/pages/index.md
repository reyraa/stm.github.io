---
layout: ../layouts/BaseLayout.astro
title: Home | STM Group
description: STM Group introduces its international business activities, product focus, and company story.
---

<section class="hero">
  <div>
    <p class="eyebrow">International business company</p>
    <h1>STM Group</h1>
    <p class="lead">
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. STM Group presents a focused,
      international profile with product pages for dates, pistachio, fruit syrups, and tobacco.
    </p>
    <div class="hero-actions">
      <a class="button-link primary" href="/contact/">Contact us</a>
      <a class="button-link secondary" href="/products/dates/">Explore products</a>
    </div>
  </div>

  <figure class="hero-media">
    <img src="/images/placeholder.svg" alt="STM Group branded placeholder image" />
  </figure>
</section>

<div class="stack">
  <section class="content-card">
    <h2 class="section-heading">Brief introduction</h2>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. STM Group is designed as a clean
      company website with simple navigation, strong imagery, and easy Markdown editing from VS Code.
    </p>
    <p>
      Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
      The site should stay easy to maintain while supporting multiple sections on each page.
    </p>
  </section>

  <section class="section-grid">
    <article class="info-card">
      <h3 class="section-heading">Products</h3>
      <ul class="tag-list">
        <li>Dates</li>
        <li>Pistachio</li>
        <li>Fruit Syrups</li>
        <li>Tobacco</li>
      </ul>
    </article>

    <article class="info-card callout">
      <h3 class="section-heading">Content workflow</h3>
      <p>
        Add page text in Markdown and place images in the matching folder in GitHub. That keeps releases
        simple and lets CI publish updates without manual editing in the browser.
      </p>
    </article>
  </section>
</div>

