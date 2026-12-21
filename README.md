# UVIVF photo comparison

Compares photos under natural light with the same subjects under ultraviolet light, which makes
many materials glow with visible colours of their own (ultraviolet-induced visible fluorescence,
UVIVF). Move the pointer over a photo to slide the divider between the two; pick a pair from the
thumbnail strip, or with the left and right arrow keys.

Live at **https://drifter-roy.github.io/uv_compare/**.

Built with React, TypeScript and Vite. The site is static: the build is plain HTML, CSS, JS and
images, which any static file server can host.

## Getting started

Requires Node 26 or later (the check scripts are TypeScript, which Node 26 runs directly).

```sh
npm install   # also installs the pre-commit hook (Husky)
npm run dev   # dev server at http://localhost:5173
```

| Command                | What it does                                                   |
| ---------------------- | -------------------------------------------------------------- |
| `npm run dev`          | Starts the dev server, which reloads on every change           |
| `npm run build`        | Type-checks, then builds the site into `dist/`                 |
| `npm run preview`      | Serves `dist/` locally, to test the build                      |
| `npm run pairs:check`  | Checks that the pairs and the images in `public/images/` match |
| `npm run format`       | Formats all files with Prettier                                |
| `npm run format:check` | Lists files that aren't formatted, without changing them       |
| `npm run lint`         | Lints with Oxlint                                              |

## Adding a pair of photos

1. Put both photos in `public/images/`.
2. Make a thumbnail of the natural-light photo, 160 px on its longest side:
   ```sh
   sips -Z 160 -s format jpeg -s formatOptions 80 public/images/NAME.jpg --out public/images/thumbnails/NAME.jpg
   ```
   (`sips` comes with macOS. Without a thumbnail, the strip shows the full photo, which works but
   downloads much more.)
3. Add an entry to `PAIRS` in `src/pairs.ts`:
   ```ts
   { natural: 'NAME.jpg', uv: 'NAME_UV.jpg', thumbnail: 'NAME.jpg' },
   ```
   An optional `description`, such as `'Fluorite on quartz'`, is read out by screen readers.
4. Run `npm run pairs:check`.

File names must match exactly, including upper and lower case: GitHub Pages treats `A.JPG` and
`a.jpg` as different files, even where macOS doesn't.

## Checks

Every image in `public/images/` and `public/images/thumbnails/` must be used by exactly one pair,
and every file a pair names must exist. `npm run pairs:check` runs the two scripts that check this,
`scripts/check-pairs.ts` and `scripts/check-thumbnails.ts`.

The pre-commit hook (`.husky/pre-commit`) runs on every `git commit`, and checks what the commit
will contain, not the files on disk:

- formatting of the staged files, showing what Prettier would change as a diff;
- the pairs and images, with `--staged`, so unstaged edits (such as pairs commented out while
  debugging) don't affect it.

The build doesn't run the checks, so it works with pairs commented out.

## Publishing

Every push to `main` publishes the site to GitHub Pages, with the workflow in
`.github/workflows/deploy.yml`. It runs the format check and `npm run pairs:check` first, and stops
without publishing if either fails, which also catches commits made with `git commit --no-verify`.
Progress is shown in the repository's **Actions** tab, which also has a "Run workflow" button to
publish again without a new commit.

One-time setup: in the repository, **Settings → Pages → Build and deployment → Source: GitHub
Actions**.

The build uses relative URLs (`base: './'` in `vite.config.ts`), so it works in any folder, such as
`/uv_compare/` on GitHub Pages, without naming it anywhere.

## Project layout

```
src/
  main.tsx          The page: renders the banner and the app, and focuses the app
  Banner.tsx        The title bar, with a description that opens on hover or click
  App.tsx           The app: the photo comparison and the thumbnail strip
  ImageCompare.tsx  The two photos with the divider
  PairNav.tsx       The thumbnail strip, its arrow buttons, and the arrow keys
  pairs.ts          The list of pairs (definitions only: the check scripts import it)
  imageUrls.ts      URLs of the photos and thumbnails
public/
  images/           The photos
  images/thumbnails/
  favicons/
scripts/            The checks, and the formatting diff for the pre-commit hook
```

## License

### Code

Copyright (C) 2026 Roy Wang

This program is free software: you can redistribute it and/or modify it under the terms of the GNU
General Public License as published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version. See [LICENSE](LICENSE) for the full text.

### Photos

Copyright (C) 2026 Roy Wang. All rights reserved.

The GPL does not cover the photos in `public/images/`, including the thumbnails in
`public/images/thumbnails/`. They may not be copied, modified, redistributed, or used in any other
way without the prior written consent of the copyright holder. This includes using them, in whole
or in part, to train, fine-tune, or evaluate machine learning or artificial intelligence models, or
adding them to datasets for that purpose.
