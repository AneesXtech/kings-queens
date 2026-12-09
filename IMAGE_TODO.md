# Image Fix List for Designer

Do **not** rename files referenced in `index.html` unless HTML paths are updated alongside them.

## 1. Remove Arabic Text
Remove Arabic text from the following assets:
- `asset/bottle-kings-gold.webp`
- `asset/bottle-kings-silver.webp`
- `asset/bottle-kings-bronze.webp`
- `asset/collection-kings-trio.webp`
- `asset/hero-kings.webp` / `asset/hero-kings-mobile.webp` / `asset/hero-kings-desktop.jpg` (`hero-kings*`)
- Check all `asset/hover-*.webp` files (`hover-kings-gold.webp`, `hover-kings-silver.webp`, `hover-kings-bronze.webp`, `hover-kings-trio.webp`, `hover-queens-sapphire.webp`, `hover-queens-ruby.webp`, `hover-queens-emerald.webp`, `hover-queens-trio.webp`) and remove any Arabic text if present.

## 2. Specific Bottle Fixes
- **`asset/bottle-queens-sapphire.webp`** (and corresponding hover image): Label must read **QUEEN’S DIAMOND** (not Sapphire); blue bottle with a blue pool background.
- **`asset/bottle-queens-emerald.webp`** (and corresponding hover image): Must show a **dark green bottle** (not light green) with a green pool background.
- **`asset/bottle-kings-gold.webp`**: **VERIFY FILE** — this currently appears to show a Queen’s Ruby bottle and may be the wrong file. Replace with the correct King’s Gold bottle.

## 3. Consistency & Quality Across All Bottle & Collection Images
- **Crystal clear quality:** Remove any blur or fading in the background or between bottles.
- **Size & alignment:** All bottles must be the same size, evenly aligned, and not cut off at any edge.
- **Backgrounds:** Each bottle should have a distinct royal background matching its colour:
  - **King’s Silver (`bottle-kings-silver.webp`):** Keep current look/background, just unblur the background.
  - **King’s Bronze (`bottle-kings-bronze.webp`):** Current background is good.
