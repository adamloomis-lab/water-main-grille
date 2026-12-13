# The Water Main Grille: design notes

## Brief

- Subject: a family-run breakfast and lunch spot at 339 Main St, Wadsworth, Ohio, in the south end
  that grew up around the Ohio Match Company (maker of the Ohio Blue Tip).
- Audience: locals and people driving in for breakfast. Most are on a phone.
- Job: get someone to read the menu, call for carry-out, or get directions.
- Stack: the existing Vite + React + Tailwind prerendered site. No animation library was added;
  motion is CSS plus the existing IntersectionObserver hook, to keep the bundle small.

## Concept card

```
Idea:        The site runs on match time: the kitchen's 6am to 2pm shift, in the town the Blue Tip built.
Metaphor:    A strike-anywhere match and the box it came in.
Signature:   The strike. A cream stick with a cobalt tip lights flame-orange: once as the hero intro,
             then on every primary button (the flame runs back along the stick) and every link
             (a line strikes across under the word, lit at its tip).
Emotion:     Early morning, something just lit.
Motion verb: Strike. Quick away, long settle. One easing: cubic-bezier(0.2, 0.9, 0.2, 1).
Screenshot:  The hero: stencil headline, the lit match under it, the brick storefront coming up to light.
```

Anchors (all real): the Ohio Match Company, the Blue Tip, the factory whistle, the menu's own
"Perfect Matches" combos, the address.

## System

| Role | Value | Use |
|---|---|---|
| Soot | `#110e0c` / `#171311` | Ground |
| Matchbox card | `#efe6d3` | Type on soot; ground of the printed sections (menu, price board) |
| Brick | `#b6402a` | Fills only. `#e8785c` as text on soot, `#8c2d1c` as text on card |
| Blue Tip | `#2c68ad` | The unlit match head |
| Flame | `#f6b23c` | Only where something has been struck: lit head, hover, focus ring |
| Line | `#3b302a` | Rules |

- Type: Big Shoulders (display, 800 to 900, uppercase), Big Shoulders Stencil (labels, prices,
  years: facts only), Bitter (body, 17 to 19px). All self-hosted in `public/fonts`.
- Shape: 2px radius everywhere. Rules, not cards.
- Section layouts never repeat: split hero, shift rail, statement plus ledger, printed price board,
  sideways photo rail, production-line timeline, one loud quote over a ruled list, call band.
- Striker strip (`.striker`): the rough band from a matchbox side, used as the divider into
  printed and brick sections.

## Decisions

- Idle motion: the lit match head flickers (hero, and the "now" marker on the shift rail while open).
- Reduced motion: no intro, no flicker, no reveals; all content visible.
- The shift rail reads Wadsworth (Eastern) time on the client. Prerendered HTML carries only the
  fixed hours, so crawlers see real, static information.
- The floating desktop "View Menu" pill was removed: the fixed nav already carries it.
- Rating stars were removed from schema (self-serving ratings are ignored by Google); the rating
  stays visible on the page as plain text.
