# CodeImage brand assets

`logos/*.svg` and `source/` are the sources. Everything else is generated:

```sh
pnpm brand:build
```

The script renders with Playwright's Chromium and also copies the icons, splash logo and Open Graph cards into `apps/codeimage/public` and `apps/website/public`.

| Folder    | Contents                                                                                                                                            |
| --------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| `logos/`  | Mark, wordmark, and logo (mark with wordmark): full colour for dark and light backgrounds, one-colour black and white. SVG sources and PNG renders. |
| `icons/`  | `favicon.ico` (16, 32, 48), `favicon.svg`, PNG icons from 16 to 1024 px, `apple-touch-icon.png`, maskable 192 and 512 px.                           |
| `social/` | Open Graph cards (dark, light), GitHub social preview, README banners and CLI banners, at 2x.                                                       |
| `source/` | Full-bleed and maskable variants of the mark, and the code window from the website hero used by the cards.                                          |

Colours: blue `#0077ff` to `#0066cc`. The cards use Mona Sans from `apps/website/public/fonts`.
