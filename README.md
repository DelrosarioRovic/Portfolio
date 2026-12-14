# Rovic — Web Developer

[Portfolio](https://rovic.vercel.app/) · [Source](https://github.com/DelrosarioRovic/Portfolio)

![Portfolio desktop preview](docs/desktop.webp)

[See the mobile layout](docs/mobile.webp)

## Local development

Use Node.js 22.12+ or Node.js 24 and npm. Run these commands in the repository root.

```sh
npm ci
npm run dev
```

To check the production build locally, run `npm run build` followed by `npm run preview`. Vite writes the static site to `dist/`. The repository includes a Vercel rewrite for the single-page app.

## Interaction

- Switch themes with the sun or moon in the header. Your browser remembers the choice when local storage is available.
- Move the pointer across the introduction to adjust the orbit. Select the JavaScript, React and Node.js icons to see their messages.
- Expand a role in Work to read its description.
- Open a project to see its screenshot, description and technologies. Use the arrow keys to browse projects and Escape to close. Only entries with a URL show **Visit Project**.

The portrait is a transparent WebP illustration. Three.js renders the orbits, star field and reflective spheres separately. The renderer loads on demand and pauses offscreen. Reduced motion and browsers without WebGL use a static composition. Fonts and artwork are served locally.

## Content and configuration

| File | What to edit |
| --- | --- |
| `src/components/Home.jsx` | Introduction, technology buttons and résumé |
| `src/components/Profile.jsx` | Bio, skill names, contact information and work layout |
| `src/experience.js` | Companies, dates, roles and descriptions |
| `src/projects.js` | Project images, descriptions, links and technologies |
| `src/components/App.jsx` | Navigation, social links and footer |
| `src/orbit.js` and `src/styles.css` | 3D scene, typography, colors, motion and print layout |
| `src/image/` | Optimized portraits, artwork and project previews |

**Résumé.** Set `VITE_REACT_RESUME` in `.env.local` or the hosting environment to link to a public résumé. Without a URL, the button opens a printable version of the existing profile, employment history and skills.

**Contact.** Without an email integration, Send opens a draft in the visitor's default email app. The visitor must send the draft. The direct email and telephone links also work independently.

The existing Sendinblue integration reads `VITE_MY_API_KEY` in the browser. Values in the client bundle are public. Keep private credentials out of this build. Use a server-side endpoint for authenticated mail and rotate any previously published key.

## Preview checks

Test the menu at phone widths, switch themes, open a project with the keyboard and check the three entries without external links. Check reduced motion and the print preview. When testing contact validation, leave a field blank to avoid sending a message.
