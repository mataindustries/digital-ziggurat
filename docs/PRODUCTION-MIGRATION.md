# Production migration · ziggurat.pages.dev (Gate 05)

The full ordered procedure, the Cloudflare token scopes and the rollback steps are in
`mataindustries/ziggurat` → `RELEASE-GATE05.md` on branch `claude/jolly-ride-l30wcu`. This file covers only this
repository's part.

**Rollback source:** `main` at `b6bfaaf`. Before deploying, record the current production deployment ID with
`npx wrangler pages deployment list --project-name ziggurat`.

## Changes

- **Two entry paths:** the hero's primary actions are *Enter the Experience* (the Access-protected private
  experience, URL in `src/data/publicManifest.json`) and *Hire ENM Studio* (`#contact`). *Explore the work* and
  *Event & LED Visuals* are kept.
- **Commercial lead:** PARALLAX, the music and mechanical Foley edition authorized by the owner on 2026-12-14,
  is the first section after the hero and reuses the Latest Creative Work layout. Its film is the exact source
  file, not re-encoded, staged into `public/media/parallax/` by `npm run prepare:parallax -- <path>` and kept out
  of Git.
- **Public-safe asset manifest:** `src/data/publicManifest.json` lists the only media this site may serve and
  the categories that must never be public. Listening approval is not distribution approval.
- **Release gate:** `scripts/check-public-release.mjs`, which `npm run build:release` runs with `--release`.
  It fails if `dist/` contains audio files, stems, masters or vocal files, unlisted PARALLAX media, a reference
  to private media routes, a second or inline GA tag, or a changed measurement ID. With `--release` it also
  requires the PARALLAX bytes to match the authorized SHA-256.

## GA4 · G-QBSGMKSJLT (same property)

`public/ga.js` is the only loader, included once by each of the four HTML entrypoints.

| Rule | Behaviour |
| --- | --- |
| Hosts | Measures only on `ziggurat.pages.dev`. Pages previews, the staging Worker and localhost send nothing. |
| Owner | `?zig_internal=1` on any page stops measurement in that browser; `?zig_internal=0` undoes it. |
| Consent | Consent Mode v2. Ads storage, user data, personalization and Google signals are always off. Analytics storage defaults to denied in the EEA, UK and Switzerland. Global Privacy Control turns measurement off. |
| Privacy | `page_location` is sent without its query string or fragment. Events carry fixed labels only, never email addresses, form content or media. |
| Duplicates | Automatic page views are off. One `page_view` per path per load, and once-keys for video milestones. |

| Event | When |
| --- | --- |
| `page_view` | Page load. Also a virtual `/work/<id>/details` view when a project chamber opens. |
| `enter_experience` | Either *Enter the Experience* link (`link_location`: hero or parallax). |
| `hire_click` | Either *Hire ENM Studio* link. |
| `generate_lead` | Any `mailto:` contact link (`method: email`). |
| `video_start` / `video_progress` (50) / `video_complete` | PARALLAX playback; `video_start` also fires for the reel dialogs. |

Room visits, instrument play and gameplay completion happen only inside the authenticated experience, which is
private staging and is deliberately not measured. Measuring them would need a public build of the experience
and a CSP change, both of which are separate decisions.

In GA4 Admin, mark `generate_lead` and `enter_experience` as key events. Leave data retention, Google signals and
ads linking as they are.
