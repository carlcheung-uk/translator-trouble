# Translator Trouble

[Play the game](https://carlcheung-uk.github.io/translator-trouble/)

A short, frantic control-room game for Saltfinch Haulage, a fictional logistics yard at Wren Yard. Calls arrive from drivers, suppliers and customers in English, Cantonese or Mandarin. Route each one to the right door, and deal with a delay, a reroute or damaged goods when they ask.

Built as a portfolio piece by Carl Cheung, who works in English, Cantonese and Mandarin.

The planned public address is [https://carlcheung-uk.github.io/translator-trouble/](https://carlcheung-uk.github.io/translator-trouble/).

## Play

- **Learner / Recruiter** shows jyutping under Cantonese and pinyin under Mandarin, highlights key words with icons, and offers an English hint for 30 points.
- **Expert** hides pronunciation and hints.
- Shifts: Quiet Monday, Peak Season, Chinese New Year Rush. Stars and a best score are kept in this browser.
- Sound uses the Web Speech API (`en-GB`, `zh-HK`, `zh-CN`) plus a few tones. If a browser has no voices, the lines stay on screen and the tones still play. Mute is in the header.

All spoken lines live in [`src/data/calls.ts`](src/data/calls.ts). Cantonese is colloquial Traditional. Mandarin is Simplified. [`chinese_lines.md`](chinese_lines.md) lists every Chinese line for proofreading.

## Scripts

```bash
npm install
npm test
npm run dev
npm run build
```

`npm test` covers scoring, routing validation and call generation. The Vite `base` is `./`, so the build can be hosted as a project site.

## GitHub Pages

[`.github/workflows/pages.yml`](.github/workflows/pages.yml) tests, builds, and deploys with GitHub Actions. In the repository settings, set Pages to deploy from GitHub Actions. The workflow runs on pushes to `main` or `master`.

Built with AI tools (Grok Bot and Cursor).
