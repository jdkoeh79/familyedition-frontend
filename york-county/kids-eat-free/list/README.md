# Kids Eat Free List — Notes

## Data: `age_filter` → `max_age`

The field previously named `age_filter` was renamed to `max_age` to better describe what it represents: the maximum child age that qualifies for the deal. The value is either a numeric string (e.g., `"12"`) or `"none"` for no age limit.

## Filter Change: Deal Age → Child Age

### Why the original filter was broken

The original filter let users select an age limit (e.g., "10 & under" or "12 & under"). This seems intuitive but fails from a parent's perspective.

**Example:** A parent with a 10-year-old selects "10 & under" expecting to see everywhere their child can eat. But the filter only shows restaurants with a `max_age` of exactly 10 — it excludes every "12 & under" deal, even though a 10-year-old clearly qualifies for those too. The parent drives past a dozen eligible restaurants they never saw on the list.

The "12 & under" filter had the same problem in reverse — it showed restaurants correctly for a 12-year-old but offered no guidance for parents of younger kids who have access to a wider set of deals.

### The new approach

Filters are now based on the **child's age**, not the deal's age limit. A parent selects their child's age group and sees every restaurant that child qualifies for — nothing more, nothing less.

The filter options are derived programmatically from the `max_age` values in the data. The age breakpoints determine the pill labels:
- The first pill is always "X & Under" (the lowest `max_age` in the data)
- Subsequent pills represent the ranges between breakpoints
- If the data changes, the pills update automatically on next render

## Pending Verification

**Persis Indian Grill** — currently listed as `age_display: "5 & Under"` and `max_age: "5"`. The original notes said "Under 5" which could mean children must be strictly younger than 5 (i.e., ages 0–4), not 5 & under. This changes whether a 5-year-old qualifies and affects which filter pill Persis appears under. **Confirm with the restaurant before the next verification cycle.**
