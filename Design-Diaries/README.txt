========================================================================
DESIGN DIARIES — WEBSITE PROJECT
Designing Your Ideas Into Reality
========================================================================

Thank you for using this project. This is a complete, static, multi-page
website built with plain HTML5, CSS3 and vanilla JavaScript only.
No frameworks, no build tools, no server required.

------------------------------------------------------------------------
1. PROJECT STRUCTURE
------------------------------------------------------------------------
Design-Diaries/
  index.html          Home page
  about.html           About Us page
  services.html        Services page
  gallery.html          Gallery page (with filters + lightbox)
  contact.html          Contact page (FormSubmit-powered form)
  thankyou.html          Thank you / form success page
  css/
    style.css            Design tokens, base styles, all components + pages
    animations.css        All keyframes and motion utility classes
    responsive.css        Media queries (desktop -> mobile)
  js/
    main.js               Navbar, mobile menu, typing effect, scroll reveal,
                            counters, gallery filter, lightbox, ripple,
                            back-to-top, smooth scroll, lazy load
    contact.js             Contact form validation
  images/
    logo.png                Your logo (background removed, transparent PNG)
    logo-original.jpeg       Your original uploaded logo
    favicon.png              Square favicon
    menu-*-placeholder.pdf   Placeholder downloadable menu PDFs
  README.txt              This file
  image-links.txt          Notes on image sourcing + how to add real photos

------------------------------------------------------------------------
2. HOW TO VIEW THE SITE
------------------------------------------------------------------------
Because this is a fully static site, you can simply double-click
index.html to open it in your browser. For the best experience (and so
relative paths behave exactly like a real server), you can also run a
tiny local server from the project folder:

    Python 3:   python3 -m http.server 8000
    Then visit: http://localhost:8000

No installation, npm, or build step is required.

------------------------------------------------------------------------
3. THE CONTACT FORM (FormSubmit)
------------------------------------------------------------------------
The contact form on contact.html is wired to FormSubmit exactly as
requested:

    action="https://formsubmit.co/designdiaries828@gmail.com"
    method="POST"

IMPORTANT — FIRST-TIME ACTIVATION:
FormSubmit requires a one-time confirmation. The FIRST time anyone submits
the form, FormSubmit will send an "activation" email to
designdiaries828@gmail.com. You must open that email and click the
confirmation link — after that, every future submission will be delivered
straight to the inbox automatically. Test the form once yourself right
after upload to complete this step.

Hidden fields already included, exactly as specified:
    _captcha  -> false
    _subject  -> "New Client Enquiry - Design Diaries"
    _template -> table
    _next     -> thankyou.html

A hidden honeypot field (_honey) was also added as basic spam protection
— it is invisible to real visitors and does not change how the form works.

The form is validated in the browser (js/contact.js) before it submits,
so incomplete or invalid entries are caught before FormSubmit even
receives them.

------------------------------------------------------------------------
4. CUSTOMIZING COLORS
------------------------------------------------------------------------
All colors live as CSS variables at the top of css/style.css inside the
:root{ } block — change a value once and it updates across every page:

    --color-sky        Primary soft sky blue
    --color-sky-deep     Deeper blue (buttons, links, gradients)
    --color-navy          Dark navy accent (headings, footer)
    --color-blush          Small pink accent from your logo
    --color-text            Body text color

------------------------------------------------------------------------
5. CUSTOMIZING THE LOGO
------------------------------------------------------------------------
Your uploaded logo was processed into images/logo.png with a transparent
background so it sits cleanly on every section. To use a different or
updated logo, replace images/logo.png with a new PNG of the same name
(ideally a transparent-background PNG, roughly square or a wide lockup).

------------------------------------------------------------------------
6. THE BACKGROUND / IMAGES
------------------------------------------------------------------------
No watercolor background photo was uploaded with this project, so the
"soft blue watercolor" look is currently created using layered CSS
gradients, blurred floating shapes and your logo's blush/navy accents —
used consistently as the hero, section, footer and overlay backgrounds,
exactly as requested. Full instructions for adding your own watercolor
photo (or any other imagery) are in image-links.txt.

------------------------------------------------------------------------
7. GALLERY PAGE
------------------------------------------------------------------------
- The "Sample Websites" cards use href="#" placeholder links for
  "View Live Website" — replace these with real project URLs.
- The "Menu Cards" cards download placeholder PDFs from /images —
  replace those PDF files with your real menu PDFs (keep the same
  filenames, or update the href in gallery.html to match new filenames).
- Visiting Cards and Poster items open a lightbox preview popup on click.
- Filter buttons (All / Websites / Visiting Cards / Menu Cards / Posters)
  animate the grid using main.js — no page reload needed.

------------------------------------------------------------------------
8. SEO
------------------------------------------------------------------------
Every page includes a unique <title>, meta description, meta keywords
and Open Graph tags. Update the placeholder
"https://designdiaries.example.com/..." Open Graph URLs to your real
domain once the site is live.

------------------------------------------------------------------------
9. DEPLOYING THE SITE
------------------------------------------------------------------------
Because everything is static HTML/CSS/JS, you can host this on any static
hosting provider — GitHub Pages, Netlify, Vercel, or standard cPanel
hosting. Simply upload the entire Design-Diaries folder (keeping the
folder structure intact) to your host's public/www directory.

------------------------------------------------------------------------
10. BROWSER SUPPORT
------------------------------------------------------------------------
Tested against modern evergreen browsers (Chrome, Edge, Firefox, Safari).
Uses IntersectionObserver, CSS Grid, Flexbox and backdrop-filter — all
well supported in current browsers. Reduced-motion is respected for
users with that OS/browser preference.

------------------------------------------------------------------------
Questions or want further customization? Reach out any time:
Phone:   +91 63801 19961 / +91 75029 88356
Email:   designdiaries828@gmail.com
Instagram: design_diaries_dd
========================================================================
