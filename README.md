# getmorph

Morph Digital Solutions’ film, experience design and creative technology portfolio. Built with Next.js, TypeScript, Lenis, GSAP ScrollTrigger and React Native Reanimated for web.

Run `npm ci` and `npm run dev` for development. Run `npm run build` to type-check and generate the static site in `out/`. Preview a root build with `python3 -m http.server 4173 --directory out`.

Service and editorial content live in `lib/content.ts`, portfolio films in `lib/projects.json`, and the regional and display collections in `lib/collections.json`.

For GitHub project Pages, build with `NEXT_PUBLIC_BASE_PATH=/getmorph NEXT_PUBLIC_ENQUIRY_MODE=email npm run build`. Publish the contents of `out/` with a `.nojekyll` file. Enquiry buttons on Pages open a populated email draft. A root deployment on Netlify can receive the contact and uae-enquiry forms. Verify notifications on that host. A configured `NEXT_PUBLIC_UAE_FORM_TOKEN` selects the pre-existing regional form endpoint on form-enabled deployments.

## Motion

The masthead introduces the studio before the first scroll opens the reel frame. Desktop wheel input uses Lenis on the GSAP clock. ScrollTrigger animates editorial sections and project imagery. The installation selector loads Reanimated for its photographic dissolve. The archive uses the browser’s View Transition API when supported. Touch, keyboard and reduced-motion visitors can reach every section through native scrolling.
