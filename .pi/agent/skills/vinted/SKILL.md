---
name: vinted-look
description: Search Vinted for garments matching a hand-drawn outfit sketch or design image.
---

When given an outfit image and constraints (size, budget, country, condition):

1. **Read & Decompose**: Use `read` on the image. Split the outfit into individual garments (or keep as one piece if requested). For each garment, extract cut, fabric, color, and 2–3 concise search queries in the target Vinted market language (e.g., Italian for `it`) plus French/English equivalents.
2. **Search via `vinted` MCP (`codemode`)**:
   - Call `mcp__vinted__search_items` with `country`, `priceMax`, `condition` (if specified, e.g., `["new_with_tags"]`), and `limit: 30`.
   - Because `search_items` has no `size` parameter, filter the returned items in JavaScript inside `codemode` to keep only items matching the requested size (and deduplicate by item ID). Keep up to 12–15 candidates per garment.
   - Note: In `codemode`, do not declare a variable named `tools` (it shadows the built-in `tools` parameter).
3. **Visual Reranking**:
   - Download candidate thumbnails to `/tmp/vinted-look/<garment>/` via `bash` (`curl -sL`), naming them `01.jpg`, `02.jpg`, etc., and keeping a mapping to their Vinted URL, price, and size.
   - If `montage` (ImageMagick) is available, stitch them into one labeled grid (`montage /tmp/vinted-look/<garment>/*.jpg -label '%t' -tile 4x -geometry 300x300+4+4 /tmp/vinted-look/<garment>/grid.jpg`) and call `read` once on `grid.jpg`. If `montage` is not installed, call `read` on the top 5–6 thumbnails individually.
   - Score candidates visually against the original design image.
4. **Output**: Return the top 3 matches per garment with direct Vinted URL, price, size, condition, and a short note on how well the silhouette/color/details match the image.
EOF
