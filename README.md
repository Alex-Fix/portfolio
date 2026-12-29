# portfolio

Source of `alexfix.dev`, my portfolio site: Angular, prerendered to static files.

## Run it

Needs Node 26 and Google Chrome (the build draws the CV with it, and the browser tests run in it).

```sh
npm ci
npm start          # dev server (no CV or llms.txt: only a build makes them)
npm run build      # static site in dist/site
npm test           # unit tests
npm run e2e        # browser tests against the built site, with its security headers
npm run lint
```

After cloning: `scripts/install-git-hooks.sh`.

## Layout

| Path                | Holds                                                                 |
| ------------------- | --------------------------------------------------------------------- |
| `src/app/content/`  | The facts shown on the page                                           |
| `src/app/os/`       | AlexOS, the desktop inside the page                                   |
| `src/app/sections/` | Page sections                                                         |
| `scripts/`          | Build steps: the CV PDF and `llms.txt` are generated from the content |
| `public/`           | Fonts, images, crawler files and `_headers`                           |
| `e2e/`              | Browser tests                                                         |
| `docs/design/`      | Design notes                                                          |

## Hosting

`dist/site` is served as static files by Cloudflare. Its configuration lives in a separate Terraform repository.

## Licences

The Inter font is under the SIL Open Font License (`public/fonts/inter-LICENSE.txt`). The build ships the notices of the JavaScript dependencies as `3rdpartylicenses.txt`.
