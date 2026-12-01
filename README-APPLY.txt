# Temple of Knowledge Academy — homepage update

This ZIP contains two Next.js files:
- `src/app/page.tsx`
- `src/app/globals.css`

It replaces the default homepage and its global styles. It does not include or modify Supabase credentials, authentication files, package.json, or database settings.

## Apply in Codespaces
1. Upload this ZIP to the root of your GitHub repository.
2. In the Codespaces terminal, run:
   `unzip -o temple-homepage-update.zip -d .`
3. Check that `.env.local` is not included in the ZIP and remains untouched.
4. If `npm run dev` is already running, refresh the browser preview. Otherwise run `npm run dev`.
5. Open port 3000 in the Ports tab.

The page uses a remote Unsplash hero photograph and Google Fonts. Replace social `#` links and the example phone number with verified academy contact details before publishing. Login and Sign Up currently point to `/login` until a dedicated registration route is built.
