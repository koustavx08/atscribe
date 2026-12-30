# Design: placement-season riso zine

Two spot inks on paper. The job ad and the resume are cut-paper blocks.

## Colour
- paper `#f4f1ea` (page), deep ink `#0b2f55` (text), federal blue `#005f99` (primary), fluoro pink `#ff48b0` (second ink), sunflower `#ffe800` (the job ad)
- Dark theme: navy stock, pink primary, blue misprint. Tokens live in `app/globals.css`.

## Type
Bricolage Grotesque for display (`font-display`), Work Sans for text.

## Shape and devices
Square corners (2px), 2px ink rules, no soft shadows. `.misprint` offsets a second ink behind display type; `.halftone` screens solid blue blocks. Tilt only on display blocks, never on form controls.

## Rules
No gradients, no icon-card grids, no claims about users or results. Label illustrative content.
