# mapping

Interactive, stage-by-stage view of the Track Responsibility regional referral maps. Users pick a region from the **Region** dropdown; the board is built at runtime from that region's SVG export.

## Running locally

The app fetches the SVG, so serve it over HTTP rather than opening the file directly:

```powershell
python -m http.server 8765
```

Then open <http://127.0.0.1:8765/index.html>. Without a region in the URL the app shows an introduction and asks the user to choose one. A region can be linked directly with `?region=<id>`, e.g. `?region=east-midlands`. The page title is always "Animated referral map", so copied links are labelled the same for every region.

## Adding a region

1. Create `regions\<region-id>\` and put the region's SVG (and PDF for reference) in it.
2. Add an entry to [regions/regions.js](regions/regions.js):

   ```js
   {
     id: "cumbria",
     name: "Cumbria",
     svg: "regions/cumbria/cumbria-regional-map.svg",
     stageTitles: ["", "Need identified", /* ...optional short title per stage */]
   }
   ```

The SVG must use the same Figma layer names as the Northumbria export:

- `Lane – <role name>` groups, each containing `<role> – stage N` groups with `Touchpoint…`, `Failure point…` and `Workaround…` children. Lane names and the number of stages are read from these.
- `Row – Responsibility overview` with `Responsibility N` groups, and `Row – Handoffs`, `Row – Visibility`, `Row – Policy and clinical safety`, `Row – Opportunities` with `<item> N` groups.
- Optional `Stage N` header groups for stage titles. `stageTitles` overrides them; stages with neither show "Referral stage N".
- System labels on cards (e.g. "GP") inside `icon <full system name>` groups, e.g. `icon EMIS (GP record system)`. The label is coloured with that group's key colour, and the full name appears when the user hovers over or focuses the label. Only text inside an `icon` group is treated as a label; any other short text stays part of the card's sentence.
