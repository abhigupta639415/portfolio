# Abhishek Gupta, full-stack developer: portfolio

My personal site, built with React, Vite, Tailwind CSS and Framer Motion.

The home page shows a 3D stack of four layers (interface, server, AI, data). Pick a request, such as "Report a pothole", and watch it travel through the layers the way it does in that project's code.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # output in dist/
```

## Change the content

Everything on the page comes from `src/data/portfolioData.js`.

- **Dates** are written as `YYYY-MM`. The site works out month names, durations and the timeline bars from them.
- **Resume:** replace `public/Abhishek_Gupta_Resume.pdf` and keep the same file name.
- **Project pictures** are in `public/projects/`.
- **Certificates** are in `public/certificates/`.

## Change the look

- Theme colours: the variables at the top of `src/index.css`.
- Layer colours: `tailwind.config.js` (marigold for interface, pink for server, lilac for AI, mint for data). The stack and skills components use the same values.
- Fonts: Anybody for headings and Hanken Grotesk for text, installed from npm, so the site makes no font requests to other servers.

## Contact form

By default the form opens the visitor's email app. To receive messages directly, create `.env.local` with a form endpoint, for example from Formspree:

```env
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your_form_id
```

## Structure

```text
src/
  data/portfolioData.js    all content
  lib/dates.js             month names and durations
  context/ThemeContext.jsx light and dark theme
  components/
    Nav.jsx  Hero.jsx  StackTracer.jsx  Statement.jsx
    Projects.jsx  FilmSearch.jsx  Experience.jsx  Skills.jsx
    Credentials.jsx  CertificateDialog.jsx  Contact.jsx  SmoothScroll.jsx
```

## Accessibility

The site works with a keyboard, keeps text contrast above 4.5:1 in both themes, and stops automatic animation when the visitor's device asks for reduced motion.
