# STM Group Website Architecture

This project is a **static marketing website** for **STM Group**.
It will be hosted on **GitHub Pages** and should be easy to update from VS Code using Markdown and image files stored in the repository.

Suggested site title:

**STM Group | International Trade & Sourcing**

---

# PROJECT GOAL

Create a clean, English-only company website that:

* introduces STM Group briefly on the home page
* presents one page per product category
* uses photos and Markdown sections for rich storytelling
* includes a contact page with team photos and company information
* requires no forms, accounts, or user-generated content

---

# CORE PRINCIPLES

1. Keep the site static and easy to publish
2. Author page content in Markdown
3. Keep images in the repository alongside content
4. Avoid unnecessary interactivity
5. Make every page editable without touching application logic
6. Preserve a consistent visual identity across all pages

---

# SITE STRUCTURE

## Main Navigation

The menu should be simple and predictable:

* Home
* Products
  * Dates
  * Pistachio
  * Fruit Syrups
  * Tobacco
* Contact

The word **Products** is a menu group, not a dedicated content page.

## Pages

### Home

* brief company introduction
* short hero section
* lightweight overview of STM Group

### Product Pages

One page per product category:

* Dates
* Pistachio
* Fruit Syrups
* Tobacco

Each product page should support:

* multiple paragraphs
* multiple sections
* dedicated images per section
* optional callouts or highlights

### Contact

* company contact details
* team or company photos
* office or business information
* no form submission

---

# CONTENT MODEL

The simplest authoring model is:

* one Markdown file per page
* one folder per page for images
* frontmatter for page metadata

Example structure:

```text
content/
  pages/
    home.md
    contact.md
  products/
    dates.md
    pistachio.md
    fruit-syrups.md
    tobacco.md
  images/
    home/
    contact/
    products/
      dates/
      pistachio/
      fruit-syrups/
      tobacco/
```

This keeps updates simple:

* edit Markdown for text
* add or replace images in the relevant folder
* commit and let CI publish the site

---

# RECOMMENDED PAGE CONTENT PATTERN

Each content file should support:

* title
* short summary
* optional hero image
* multiple sections with headings
* image blocks inside or between sections

Example section pattern:

```md
## Overview
Lorem ipsum dolor sit amet.

## Product Highlights
Lorem ipsum dolor sit amet.

## Gallery
```

---

# DESIGN DIRECTION

The brand logo already suggests:

* white
* dark blue
* light orange

Use these colors sparingly and intentionally:

* dark blue for structure, headers, and navigation
* orange for accent or emphasis
* white for space and readability

The site should feel:

* professional
* international
* trustworthy
* visually calm

---

# TECHNOLOGY SHAPE

The project should stay:

* static
* GitHub-friendly
* Markdown-driven
* buildable through CI/CD

Recommended implementation shape:

* static site generator
* Markdown content pipeline
* asset folders for photos
* GitHub Pages deployment

---

# RESPONSIBILITY RULES

## Content

* Markdown owns the page text
* Images live in the repository
* Page structure stays reusable

## Layout

* Shared navigation is centralized
* Page shells stay consistent
* Product pages reuse the same base layout

## Publishing

* CI builds the site
* GitHub Pages hosts the result
* No manual edits in GitHub web UI are required

---

# IMPLEMENTATION PHASES

## Phase 1 — Site Skeleton

* create base layout
* create navigation
* wire page routing

## Phase 2 — Content Pages

* build home page
* build contact page
* build product page template

## Phase 3 — Asset Workflow

* organize images per page
* confirm Markdown authoring flow
* verify asset loading in build output

## Phase 4 — Publish Pipeline

* set up GitHub Actions
* deploy to GitHub Pages
* confirm rebuild on content changes

---

# FILE CREATION RULE

When adding a new page or section:

1. add the Markdown file
2. add matching images
3. update navigation only if needed
4. verify the page renders correctly

---

# LONG-TERM GOAL

The site should remain easy to maintain as content changes:

* new photos can be added without code changes
* page copy can be updated in Markdown
* publishing should remain one push away
