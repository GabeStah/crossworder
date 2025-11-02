This is a [Plasmo extension](https://docs.plasmo.com/) project bootstrapped with [`plasmo init`](https://www.npmjs.com/package/plasmo).

## Projet Status

- Continue updating the `/data/default.crossword.html` file with the latest NY Times Crossword HTML structure. Shorten the file as much as possible to pass to AI agent.

## Getting Started

First, run the development server:

```bash
pnpm dev
# or
npm run dev
```

Open your browser and load the appropriate development build. For example, if you are developing for the chrome browser, using manifest v3, use: `build/chrome-mv3-dev`.

You can start editing the popup by modifying `popup.tsx`. It should auto-update as you make changes. To add an options page, simply add a `options.tsx` file to the root of the project, with a react component default exported. Likewise to add a content page, add a `content.ts` file to the root of the project, importing some module and do some logic, then reload the extension on your browser.

For further guidance, [visit our Documentation](https://docs.plasmo.com/)

## Making production build

Run the following:

```bash
pnpm build
# or
npm run build
```

This should create a production bundle for your extension, ready to be zipped and published to the stores.

## Submit to the webstores

The easiest way to deploy your Plasmo extension is to use the built-in [bpp](https://bpp.browser.market) GitHub action. Prior to using this action however, make sure to build your extension and upload the first version to the store to establish the basic credentials. Then, simply follow [this setup instruction](https://docs.plasmo.com/framework/workflows/submit) and you should be on your way for automated submission!

## Features

### Planning

1. [ ] Configuration UI for the extension within the Plasmo popup menu.

- Configurations should be saved to the browser's local storage.
- Multiple built-in configurations should be provided as presets and selected from a dropdown.
- A "Custom" configuration should be provided to allow the user to adjust the UI elements manually.

The configuration UI should allow the user to adjust the following UI elements:

- Dark mode toggle
- Overall grid size
- Font size
- Color contrast
- Background colors for key elements (e.g. page, grid, grid cells, grid lines, clues list, active clue, etc.)
- Text colors for key elements (e.g. grid cells, clues list, active clue, etc.)
