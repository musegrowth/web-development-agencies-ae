# Listicle content contract

`listicles.json` is the **single source of truth** for every `/categories/[slug]`
listicle page. Editing this file changes what renders: no component change, no
rebuild of UI code. Add an agency, reorder ranks, rename a service tag, publish a
new sub-category: the page re-renders from the JSON.

```
listicles.json
└── categories[]                 → the top-level group ("Web Development")
    └── sub_categories[]         → one listicle page ("Web Development")
        └── agencies[]           → the cards on that page
```

The route slug **is** the sub-category slug: `/categories/web-development`.

---

## File-level

| Field | Type | Notes |
| --- | --- | --- |
| `version` | string | Free-form, for your own change tracking. |
| `updated` | string | Date of your last edit, as YYYY-MM-DD. The sitemap uses it as the `lastmod` of the home, agency and ranking pages, so change it whenever you edit agencies. |
| `defaults.lists` | `List[]` | Tab set applied to every sub-category that doesn't define its own. |
| `defaults.summarize_prompt` | string | Fallback prompt for the "Summarize this page with ChatGPT" button. |

## Category

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | **Required.** Groups sub-categories together; drives the "Related in …" sidebar. |
| `name` | string | **Required.** Rendered as the eyebrow above the H1 and in "Related in {name}". |
| `description` | string | Optional. |
| `sub_categories` | `SubCategory[]` | **Required.** |

## Sub-category: one listicle page

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | **Required.** The URL segment. |
| `name` | string | **Required.** Used in the breadcrumb, FAQ heading, and CTA copy. |
| `flag` | `"published" \| "draft" \| "featured"` | `draft` removes the page from the site (route, sitemap, and related lists). Defaults to `published`. |
| `meta_title` | string | `<title>`. Falls back to `heading`. |
| `meta_description` | string | Meta + OG description. Falls back to `description`. |
| `heading` | string | The H1. Falls back to `Top {name} Agencies`. |
| `subheading` | string | The sentence under the H1. |
| `description` | string | Short intro; also the meta fallback. |
| `updated` | string | Shown as the "Updated …" chip. Omit and the chip disappears. |
| `lists` | `List[]` | The tab bar. Omit to inherit `defaults.lists`. |
| `readme` | `Readme` | The collapsible README block. Omit and the block disappears. |
| `faqs` | `{question, answer}[]` | The FAQ accordion. Omit and the section disappears. |
| `summarize_prompt` | string | `{{URL}}` is replaced with the live page URL. |
| `agencies` | `Agency[]` | The cards. |

### `List` (a tab)

```json
{ "key": "top-10", "label": "Top 10", "limit": 10 }
```

`limit: null` shows every agency. A tab whose `limit` exceeds the number of
agencies on the page is hidden automatically, so a 12-agency list never shows an
empty "Top 50" tab.

### `Readme`

```json
{
  "title": "About web development agencies",
  "summary": "Always visible, above the toggle.",
  "sections": [
    { "heading": "…", "body": "…", "bullets": ["…"] }
  ]
}
```

`sections` render only after the reader expands the block.

---

## Agency

Only `agency_title` is required. Every other field degrades gracefully: a
missing field hides its UI element rather than rendering an empty box.

| Field | Type | Notes |
| --- | --- | --- |
| `agency_title` | string | **Required.** The card headline. |
| `slug` | string | Defaults to a slug derived from `agency_title`. The agency’s profile page is `/agencies/<slug>`. |
| `rank` | number | Sort order and the number chip. Defaults to array position. |
| `flag` | string | Not rendered: Windows cannot draw flag emoji, so the card always uses a pin icon. Kept for compatibility. |
| `logo` | `{ initials, gradient, url }` | `url` is a square image, e.g. `"/logos/musemind.png"` in `public/logos/`. `gradient` is a Tailwind gradient pair, e.g. `"from-emerald-400 to-teal-600"`. `initials` defaults to the first letters of the name. |
| `tagline` | string | Short line, currently used for search matching. |
| `description` | string | The card paragraph. |
| `location` | object or string | `{ city, state, state_code, country }`, or `"City, State"`. **`state` is what the Location filter groups on**: for non-US agencies put the region or country there. |
| `office_cities` | string[] | Other UAE cities with an office, e.g. `["Abu Dhabi"]`. The agency also appears on those city pages; its card still shows `location`. |
| `team_size` | string | Display range, e.g. `"50 - 249"`. |
| `team_size_bucket` | enum | `boutique \| small \| medium \| large \| enterprise`. If omitted it is derived from the first number in `team_size` (`<10` boutique, `<50` small, `<250` medium, `<1000` large, else enterprise). |
| `founded` | number | Shown as "Est. 2019". |
| `min_project`, `hourly_rate` | string | Reserved for the profile page. |
| `pricing_model` | string | How the agency charges, e.g. `"Project-based, monthly retainer"`. Shown in the home comparison table; left out, it shows "Not listed". |
| `rating`, `reviews` | number | Rendered in the card header. Omit both and the card says "Not yet rated". |
| `rating_source` | string | Where the rating comes from, e.g. `"Clutch"`, shown as "50 reviews on Clutch". |
| `scores` | object | Editorial scores out of 10 for the home comparison table: `design_taste`, `process`, `results`, `team_depth`. `total` is optional; leave it out and the site shows the average of the four. Any score left out shows as "Not scored". |
| `badges` | string[] | `verified`, `linkedin_verified`, `top_rated`, `google_partner`, `aws_partner`, `enterprise_ready`. Unknown keys are ignored. `verified` feeds the sidebar's Quick Stats count. |
| `services` | string[] | Service tag pills. All of them show. |
| `industries` | string[] | Search-only today. |
| `highlights` | string[] | Reserved for the profile page. |
| `website_url` | string | |
| `linkedin_url` | string | |
| `clutch_url` | string | |
| `designrush_url` | string | |

### Platform icons: the active/inactive rule

The four `*_url` fields drive the icon row in the card footer:

* **URL present** → the icon renders in that platform's brand colour and links
  out (`target="_blank"`, `rel="noopener noreferrer nofollow"`).
* **URL absent or `""`** → the icon renders **gray** and is not a link. It is
  still announced to screen readers as "… profile not on file".

Use `""` rather than deleting the key when you want the gap to be explicit.

---

## Derived values: do not author these

The sidebar counts are computed from the agency array on every render, so they
can never drift from the content:

* **Quick Stats → Verified**: agencies carrying the `verified` badge.
* **Quick Stats → Agencies / Locations**: array length, distinct `location.state`.
* **Team Size counts**: grouped by `team_size_bucket`; buckets with zero
  agencies are hidden.
* **Location counts**: grouped by `location.state`, sorted by count. The list
  collapses after eight entries.
* **"Showing N agencies"**: the live filtered count.

## Categories not in this file

Any `/categories/[slug]` not present here still renders the same page, in
its "Ranking in progress" state, using the text in `src/lib/data/categories.ts`.
Add the category here and the ranking replaces it.
