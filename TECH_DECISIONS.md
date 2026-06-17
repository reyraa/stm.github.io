# STM Group Website - Technology & Architecture Decisions

## Site Identity

Suggested title:

* STM Group | International Trade & Sourcing

## TECH STACK DECISIONS

* Use a static site generator for simple GitHub Pages deployment
* Use Markdown for page copy and section structure
* Keep images in the repository next to page content
* Use GitHub Actions for build and publish automation
* Avoid forms, databases, or authenticated user features

## CONTENT DECISIONS

* One page per product category
* Group product links under a Products menu label
* Keep the home page short and introductory
* Keep the contact page informational, with pictures and contact details
* Support multiple paragraphs and multiple image blocks on every product page

## VISUAL DECISIONS

* Base palette comes from the logo
* Dark blue is the primary structural color
* Light orange is an accent color
* White remains the dominant background color

## CONTENT AUTHORING DECISIONS

* Use Markdown files as the primary editing surface
* Store images in per-page folders
* Prefer simple frontmatter for titles, summaries, and hero images
* Keep the format flexible enough to add sections without changing templates

## DEPLOYMENT DECISIONS

* Build the site in CI
* Publish the generated static output to GitHub Pages
* Keep deployment repeatable from repository commits
