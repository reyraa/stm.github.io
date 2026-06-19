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
* Use one prominent `h1` per page, with supporting section titles kept short and editorial
* Remove the `PRODUCT PAGE` label and lead product pages with a large product-name hero

## VISUAL DECISIONS

* Base palette comes from the logo
* Dark blue is the primary structural color
* Light orange is an accent color
* The site uses a dark blue page shell throughout instead of white content cards
* Page content should align to the same width as the fixed header and footer
* Supporting subtitles and labels should be uppercase, white, or light blue
* Keep supporting text at font weights 300 or 400, reserving bold weight for the main page title
* Use no section backgrounds and no border radius around sections
* Use minimal separator lines instead of section borders
* Product hero images should be full-bleed, 100vh, and sit beneath the fixed header
* Product gallery images should use the contact-page rounded image treatment until we decide otherwise
* Product galleries should behave like sliders, show two images on desktop/tablet, one on mobile, and support arrows plus centered dash pagination

## CONTENT AUTHORING DECISIONS

* Use Markdown files as the primary editing surface
* Store images in per-page folders
* Prefer simple frontmatter for titles, summaries, and hero images
* Keep the format flexible enough to add sections without changing templates
* Favor text-and-photo sections over generic card grids when telling product stories

## DEPLOYMENT DECISIONS

* Build the site in CI
* Publish the generated static output to GitHub Pages
* Keep deployment repeatable from repository commits
