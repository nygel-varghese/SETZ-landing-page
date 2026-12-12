# SETZ — Vanilla landing page

This version uses plain HTML, CSS and JavaScript. No React, JSX, build tools or package installation are required.

## Files
- `index.html` — page structure and content
- `css/styles.css` — all responsive styling and brand tokens
- `js/script.js` — mobile menu, solutions tabs, enquiry form behaviour
- `assets/` — place approved SETZ logo and project imagery here

## Run it
You can open `index.html` directly in a browser. For local development, use VS Code with the Live Server extension and choose **Open with Live Server**.

## Interactions
- Mobile navigation opens and closes with JavaScript.
- Solutions tabs switch their content without reloading the page.
- FAQ uses native HTML `<details>` and `<summary>` elements.
- Enquiry form validates required fields and copies the enquiry text to the clipboard. It does not send information to SETZ.

## Before launch
Replace temporary wordmark and image placeholders with approved SETZ assets. Confirm service descriptions, company profile, FAQs, office details and contact routing. Connect the form to an approved endpoint before publishing.

## External resources
Google Fonts supplies Manrope and Inter. Lucide's browser script supplies SVG icons. For fully self-hosted deployment, download and host those assets locally.
