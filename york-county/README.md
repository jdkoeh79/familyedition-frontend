# York County Family Edition — Frontend

## Pages

| Route | Source | Notes |
|---|---|---|
| `/york-county/` | `index.html` | Subscribe landing page — edit directly |
| `/york-county/kids-eat-free/` | `kids-eat-free/index.html` | Lead magnet landing page — edit directly |
| `/york-county/kids-eat-free/list/` | `kids-eat-free/list/index.html` | Restaurant guide — **rendered from template, do not edit directly** |
| `/york-county/thank-you/` | `thank-you/index.html` | Post-subscribe confirmation — edit directly |

## Shared Stylesheet

All pages link `/assets/styles.css` from the domain-level shared stylesheet at `frontend/familyedition.co/assets/styles.css`. Page-specific styles live in each page's own `<style>` block and override the shared sheet as needed.

## Kids Eat Free List — Rendered Page

The list page at `kids-eat-free/list/` is generated from a Jinja2 template and a JSON data file. Do not edit `index.html` directly — changes will be overwritten on the next render.

**To update restaurant data:**
1. Edit `kids-eat-free/list/data.json`
2. Re-render: `py scripts/render_page.py familyedition.co/york-county/kids-eat-free/list`
3. Upload the rendered output and invalidate CloudFront

**Source files:**
- `kids-eat-free/list/data.json` — restaurant records and page metadata
- `kids-eat-free/list/template.html` — Jinja2 template
- `kids-eat-free/list/index.html` — rendered output (committed for reference, but generated)

### data.json schema

Top-level keys:

| Key | Type | Description |
|---|---|---|
| `meta` | object | `last_verified` (display string), `total_spots` (int) |
| `featured` | object | Spotlight restaurant: `name`, `meta`, `description` |
| `restaurants` | array | All restaurant records (see below) |

Per-restaurant fields:

| Field | Type | Description |
|---|---|---|
| `name` | string | Restaurant name |
| `city_display` | string | Display string shown on card (e.g. `"Rock Hill"`) |
| `city_filter` | string | Filter key used by JS (`"rock-hill"`, `"fort-mill"`, `"both"`) |
| `days` | array | Days deal is available (`"monday"` … `"sunday"`) |
| `start_time` | string or null | Deal start time (e.g. `"5:00 PM"`); null if always-on or use `time_lines` |
| `end_time` | string or null | Deal end time; null if open-ended or use `time_lines` |
| `time_lines` | array or null | Multi-line time display (overrides `start_time`/`end_time`); use when hours vary by day or location |
| `free` | boolean | True if kids eat completely free; false if discounted |
| `price` | string or null | Discounted price string when `free` is false (e.g. `"$1.99"`) |
| `single_friendly` | boolean | True if deal works for solo parents (1 kid per adult or better) |
| `age_filter` | string | JS filter key: `"none"` (no limit), `"5"`, `"10"`, `"11"`, `"12"` |
| `age_display` | string or null | Human-readable age limit shown on card; null if no limit |
| `website` | string or null | Restaurant URL |
| `notes` | string or null | Additional deal notes shown in expandable section |
| `loc_badge` | string or null | Location badge text when name alone is ambiguous (e.g. `"Pleasant Hill Rd."`) |

**`time_lines` vs `start_time`/`end_time`:** Use `start_time`/`end_time` for simple cases — the template injects an en-dash between them. Use `time_lines` (array of strings) when hours vary by day or location (e.g. Salsaritas, Towne Tavern).

## Local Preview

Pages that reference the shared stylesheet cannot be opened directly from the filesystem. Serve the `frontend/` directory from the repo root:

```bash
py -m http.server --directory frontend 8000
```

Then open `http://localhost:8000/york-county/`, `/york-county/kids-eat-free/`, etc.

## Deploying Changes

```bash
# Upload a page file
aws s3 cp frontend/familyedition.co/york-county/<path> s3://<bucket>/familyedition.co/york-county/<path>

# Upload a shared asset (stylesheet, logo)
aws s3 cp frontend/familyedition.co/assets/<file> s3://<bucket>/familyedition.co/assets/<file>

# Invalidate CloudFront
aws cloudfront create-invalidation --distribution-id <dist-id> --paths "/york-county/<path>"
```

Bucket and distribution ID can be found via:
```bash
aws s3 ls | grep newsletter
aws cloudfront list-distributions --query "DistributionList.Items[?contains(Origins.Items[0].DomainName,'frontendbucket')].Id" --output text
```
