# Augusto’s personal site

A small, original personal homepage inspired by the structure of anabeatriz.sh, not its visuals or assets. The profile README is intentionally unchanged.

## Run

Node.js 22.12+ is the only runtime dependency. No package installation is needed.

```sh
npm run dev                 # http://localhost:3000, serves source
npm test                    # privacy boundaries and content rendering
npm run build               # static files in dist/
npm start                   # production server on 0.0.0.0:3000
```

Set `PORT` to use another port. The built `dist/` can also be hosted by any static host. Unknown paths return a real 404. There is no backend, analytics, third-party browser request, or service worker. Theme is stored locally in the browser, when storage is available. All project content and native disclosure controls work without JavaScript.

## Projects and GitHub sync

`data/curation.json` is the explicit, owner-approved list of repositories and human-reviewed portfolio summaries. It includes five private projects and two public iOS projects. The GitHub profile repository supplies the author's introduction rather than appearing as a project. Private project descriptions are deliberately high-level; machine snapshots, customer data, internal URLs and configuration never enter the site.

```sh
gh auth status              # authenticated GitHub CLI with access to the list
npm run sync                # refresh public/private status atomically
npm test && npm run build
```

The sync uses authenticated `gh api` calls for each approved repo and the profile repo. It exports only reviewed presentation fields and a source URL **when GitHub says the repository is public**. It never exports raw API responses, credentials, private repository links, raw private descriptions or a browser-side GitHub token. Visibility errors fail closed, leaving the prior snapshot unchanged. After making a repository private, run sync and rebuild before publishing again.

Curated copy stays stable when a repository README changes; edit the curation to change portfolio language. New repositories require explicit curation rather than automatically publishing arbitrary private projects. `data/projects.json` is the sanitized, checked-in snapshot used for offline/reproducible builds. Sync runs on demand before a rebuild, not on a hidden schedule: this version needs no long-lived GitHub token on the host or in CI. `npm run sync` does not deploy or commit for you.

## Design and assets

Warm paper, forest green, terracotta and original CSS/SVG coastal desk artwork. Instrument Serif and DM Sans are self-hosted with OFL licenses in `site/assets/`. App icons are rendered from the original monogram. The layout includes keyboard-accessible project filters, native project disclosures, reduced-motion support, and a persistent light/dark switch.

The site is in English to match the request and profile introduction. Product names retain their original language. There are no invented contact addresses, availability claims, personal hobbies, project metrics or demo links.

The Devin preview is session-authorized, not a public custom-domain deployment. Publishing to a domain and continuous scheduled syncing are separate follow-ups.
