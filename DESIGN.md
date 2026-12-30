# Gaia Baby — lemon-ink daybook

## Overview

A light, domestic editorial style for helpful products that fit into an ordinary day. Pale cyan paper and cool stone sit behind gently rounded sans-serif headlines, practical grotesk body text, and sparse flashes of Passry cyan. Hand-drawn marginalia and carefully staged interface views make the page feel lived-in without crowding the reading space; a few night-cyan scenes bring a different mood to the longer story.

### Essentials

- One centered promise above one real object: the default marketing opening uses two 58px medium-weight lines, a narrow 18px lede and a 52px action row, then a centered 312px-wide device rising from the bottom of the screen.
- The second thought changes tone, not weight: in the big product scenes set both phrases at 69.1px/0.98 in Figtree 500 and soften the final phrase; put a tiny 11px tracked label and a leading hairline above them.
- Conversion looks like a destination, not a campaign sticker: use compact black store badges where relevant and a 52px hairline pill with a plain arrow for the adjacent route; for a web product use one ink-filled pill and one outlined pill as the equivalent.
- Color behaves like light and ink: pale cyan paper and stone dominate the reading space, deep teal shifts the mood in a handful of immersive scenes, and Passry cyan stays on actions and small details rather than filling a band.
- Line drawings gather at the edges: put an irregular pile of outlined objects at the base of the opening and give one or two details a cyan fill. Without existing illustrations, draw new everyday objects from the user's world with a few rounded SVG paths.
- Show the product at two scales: let a pale, roughly 400px-wide detail card overlap the much narrower device it came from. Without product UI, stage a single output or physical detail in front of its parent object and isolate one meaningful reading or action.
- End on a sentence, not another sales pitch: a centered 50px closing line, the same destination actions, and a short practical note sit in open space before the ruled utility footer.

## Colors

Primary colors are sampled from `apps/website/src/assets/PASSRY_Logo.png`. The wordmark fill is `#06e9ed`. Darker teal, paper, and ink values are mixed from that cyan so text and callouts stay readable.

### Brand

| Name | Value | Token | Roles | Use |
| --- | --- | --- | --- | --- |
| Passry cyan | `#06e9ed` | `--color-primary` / `--color-lemon` | action, accent | Primary buttons, status pills, tiny illustration fills, and marks that introduce a topic. Pair with ink text. |
| Deep teal | `#03696b` | `--color-olive` | surface, link, border | Focus outlines, restrained links, numbered steps, and solid callouts. Derived by darkening Passry cyan for contrast on paper. |

### Accent

| Name | Value | Token | Roles | Use |
| --- | --- | --- | --- | --- |
| Passry cyan | `#06e9ed` | `--color-lemon` | accent | Tiny illustration fills, a focused UI detail and marks that introduce a topic. |

### Neutral

| Name | Value | Token | Roles | Use |
| --- | --- | --- | --- | --- |
| Soft black | `#071416` | `--color-ink` | text, action | Default headline, action label on cyan, and outline-illustration ink. |
| Teal gray | `#3f5a5c` | `--color-copy` | text | Default paragraph, note and utility-link color. |
| Cyan stone | `#c5e4e6` | `--color-stone` | surface | Accordion rows and the extracted product detail in front of the device. |
| Cyan mist | `#d5eef0` | `--color-mist` | surface | Subordinate panels, chips and highlighted menu rows; also an inset light callout. |
| Cyan veil edge | `#d7e8e9` | `--color-rule` | border | Header and footer rule over pale cyan paper. |
| Cyan wash edge | `#dcecee` | `--color-olive-edge` | surface, border | Secondary-button hairline and proof-strip dividers. |
| Chalk | `#eef8f8` | `--color-reverse` | text | Light foreground over deep teal, including the headline in an inset callout. |
| Pale cyan paper | `#f4fbfb` | `--color-canvas` | background | Base of the light gradient and source of the translucent header and inset pale fills. |

### Page-type variants

| Only for | Name | Value | Token | Roles | Use |
| --- | --- | --- | --- | --- | --- |
| phone product demonstrations | Night core | `#050b0c` | `--color-bezel-dark` | surface | Deepest part of the phone frame gradient. |
| phone product demonstrations | Night rim | `#16383b` | `--color-bezel-light` | surface | Lit ends of the phone frame gradient. |
| immersive product scenes | Scene teal | `#3f5a5c` | `--color-scene-copy` | text, border | Second phrase and body in the light version of an immersive product scene. |
| inset teal callouts | Chalk wash | `#b7d4d6` | `--color-muted-reverse` | text | Supporting copy over deep teal. |
| specialist product previews | Pale cyan | `#7af3f5` | `--color-warning` | surface | Preview-status notice background, distinct from the brighter cyan badge. |

## Typography

- **Figtree** — Marketing headings and prominent numbers. Open, gently rounded geometric sans; medium weight without a heavy silhouette. Font stack: "Figtree", Inter, system-ui, sans-serif.
- **Inter** — Body, notes, utility navigation and action labels. Straightforward UI grotesk, regular and open at paragraph sizes. Font stack: "Inter", -apple-system, system-ui, sans-serif.

| Recipe | Font | Weight | Size | Line height | Tracking | Scales with viewport | Use |
| --- | --- | --- | --- | --- | --- | --- | --- |
| scene-heading | Figtree | 500 | 69.1px | 0.98 | -0.035em | fixed | Two tonal phrases in a paced product story. |
| hero | Figtree | 500 | 58px | 1.06 | -0.022em | fixed | Centered opening promise. |
| chapter-heading | Figtree | 500 | 52px | 1.02 | -0.028em | size clamp(32px, 4.1vw, 52px) | Default feature-section lead, including alternate left and right splits. |
| close | Figtree | 500 | 50px | 1.06 | -0.018em | fixed | Centered remark before the repeated download action. |
| lede | Inter | 400 | 18px | 1.5 | normal | size clamp(16px, 1.4vw, 18px) | Centered opening support; the desktop metrics also suit paired section intros. |
| body | Inter | 400 | 17px | 1.65 | normal | size clamp(15px, 1.25vw, 17px) | Default feature explanation. |
| question | Figtree | 500 | 17px | 1.06 | -0.018em | fixed | Accordion summary text. |
| detail | Inter | 400 | 15px | 1.5 | normal | fixed | FAQ answers, demo captions and specialist jump links. |
| action | Inter | 500 | 15px | 1.5 | normal | fixed | Pill and directional text action. |
| nav | Inter | 500 | 14px | 1.5 | normal | fixed | Main header controls. |
| note | Inter | 400 | 14px | 1.5 | normal | fixed | Practical notes, proof-strip copy and footer utilities. |
| locale | Inter | 400 | 13px | 1.5 | normal | fixed | Language links below utility links; the current one is medium ink. |
| eyebrow | Inter | 400 | 11px | 1.5 | 0.12em, uppercase | fixed | Small chapter topic above the sentence-case headline. |

### Page-type variants

| Only for | Recipe | Font | Weight | Size | Line height | Tracking | Scales with viewport | Use |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| specialist feature and origin-story pages | specialist-hero | Figtree | 500 | 84px | 1.06 | -0.018em | size clamp(46px, 6.4vw, 84px) | Left-aligned opening statement for a narrower subject. |
| specialist overviews, FAQ introductions and origin stories | paired-heading | Figtree | 500 | 64px | 1.06 | -0.018em | size clamp(38px, 5vw, 64px) | A large heading on the left of an explanatory heading pair. |
| long-form product storytelling | word-block | Figtree | 500 | 62px | 1.5 | normal | fixed | Capital letters as the material of a single typographic interlude. |
| enlarged product details | measurement | Figtree | 500 | 58.2px | 1 | -0.045em | fixed | One large number low in a lifted detail card, with an optically much smaller adjacent unit. |
| specialist feature and origin-story pages | specialist-close | Figtree | 500 | 52px | 1.06 | -0.018em | size clamp(32px, 4.4vw, 52px) | Centered, compact closing sentence. |
| specialist feature pages | inset-heading | Figtree | 500 | 48px | 1.06 | -0.018em | size clamp(28px, 4vw, 48px) | Title in the restrained olive or sage editorial callout. |
| origin-story cards | origin-title | Figtree | 500 | 24px | 1.06 | -0.018em | fixed | Name of a single design detail. |
| specialist resource grids | guide-title | Figtree | 500 | 22px | 1.2 | normal | fixed | Link title at the base of a resource tile. |
| specialist feature and origin-story pages | specialist-lede | Inter | 400 | 21px | 1.5 | normal | size clamp(18px, 2vw, 21px) | Opening copy alongside or beneath the specialist headline. |
| wearable demonstrations | demo-title | Figtree | 500 | 20px | 1.2 | normal | fixed | Centered title under each device in a demo trio. |
| specialist feature proof strips | proof-title | Figtree | 500 | 18px | 1.2 | normal | fixed | Short promise above one proof sentence. |
| immersive product scenes | scene-body | Inter | 400 | 17px | 1.6 | normal | size clamp(15px, 1.25vw, 17px) | Shorter prose measure and slightly closer leading in sticky story panels. |
| inset olive callouts | inset-body | Inter | 400 | 16px | 1.5 | normal | fixed | Chalk wash copy in the darker editorial callout. |
| immersive product scenes | scene-quote | Inter | 400 | 15px | 1.65 | normal | size clamp(14px, 1.1vw, 15px) | Short attributed quotation beside the product rather than a separate testimonial card. |
| origin-story cards | origin-body | Inter | 400 | 15px | 1.55 | normal | fixed | Two or three short sentences beside a small drawing. |
| wearable demonstrations | pause-label | Inter | 500 | 14px | 1 | normal | fixed | Compact standalone demo control. |
| specialist feature and origin-story pages | topic | Inter | 500 | 13px | 1.5 | 0.08em, uppercase | fixed | Hero topic with a little luminous yellow dot before it. |
| annotated product vignettes | figure-caption | Inter | 400 | 12px | 1.5 | normal | fixed | Centered, approximately 257px wide, immediately beneath the device; explains what the viewer is seeing. |

Sizes are for a 1440px-wide desktop window. Recipes with a viewport formula grow and shrink with the window; use the formula (for example in `clamp()`), not the fixed pixel value.

**Notes:**

- Figtree stays at 500; the broad hierarchy comes from scale, narrow measures and deliberate wraps, not jumps to bold. The fastest, tightest leading belongs to the two-part scene headline; the most open belongs to explanatory paragraphs.
- Keep ordinary copy in sentence case with full stops. Save tracked capitals for topics and the letter sculpture, not navigation or button labels.

## Layout

**Density:** Airy at the scale of a screen; close and practical within each proof cluster.

### Spacing

| Value | Use |
| --- | --- |
| 8px | Compact inline icon and secondary-text separation. |
| 14px | Typical eyebrow-to-heading margin in lighter chapters. |
| 16px | Action siblings and tile gutters; also opening support and note offsets. |
| 24px | Default chapter heading-to-copy gap and specialist closing stack. |
| 32px | Hero lede-to-action step and padding above and below footer utilities. |
| 57.6px | Two-column spacing in the immersive scenes. |
| 112px | Opening top inset and deep chapter grid gap. |
| 116px | Typical light chapter block padding. |
| 136px | Major specialist editorial section padding. |
| 168px | Default closing band breathing room on both sides. |

### Containers and grids

- **Shared wrap**: max width 1140px · side padding 20px. Centered border-box wrap yielding 1100px of working width. Anchors navigation, features and footer.
- **Story stage**: max width 1140px · 2 columns · gap 57.6px · side padding 20px. Two near-equal tracks; alternate device and copy, vertically centered within a viewport-height scene.
- **Deep chapter**: max width 1140px · 2 columns · gap 112px · side padding 20px. Bias toward the illustration or UI, with a roughly 353px copy measure; flip the emphasis side between chapters.
- **Specialist heading pair** (only for specialist feature and origin-story pages): max width 1140px · 2 columns · gap 32px · side padding 20px. A narrow headline and wider description (0.75fr / 1.25fr on the largest heading pairs); align the copy near the bottom of the headline.
- **Origin grid** (only for origin stories): max width 1100px · 2 columns · gap 16px. Two pale horizontal cards per row in the shared wrap.

## Corner radius

| Only for | Element | Radius |
| --- | --- | --- |
|  | Action pills | 9999px (pill) |
|  | Store badge frame | 9px |
|  | Editorial panels and group corners | 24px |
| enlarged product details | Extracted metric card | 21.6px |

## Surfaces and depth

### Shadows

| Name | Value | Use |
| --- | --- | --- |
| Device grounding | `0px 2px 3px rgba(29, 29, 27, 0.16), 0px 40px 80px rgba(29, 29, 27, 0.24), inset 0px 1px 1px rgba(255, 255, 255, 0.22)` | A short contact edge, broad low haze and tiny rim highlight on the phone shell. |
| Open menu lift | `0px 18px 40px rgba(29, 29, 27, 0.16)` | Anchor the floating navigation panel above the page. |

### Surfaces

#### Sage paper · level 0

**Use:** Default full-page field for the opening, text chapters and closing.

**CSS:** `background-color: #f4fbfb; background-image: linear-gradient(160deg, rgba(6, 233, 237, 0.06), rgba(255, 255, 255, 0.16)), linear-gradient(rgb(244, 251, 251), rgb(236, 248, 248) 14%, rgb(232, 246, 247) 30%, rgb(238, 248, 248) 45%, rgb(241, 250, 250) 62%, rgb(232, 247, 248) 78%, rgb(228, 245, 246) 90%, rgb(240, 250, 250))`

**Observed:** A low-contrast drift from cool cyan haze to pale chalk; no separate box behind the hero text.

**Transfer:** Make the color change broad enough that it reads as ambient daylight, not as a decorative gradient in each card.

#### Deep chapter wash · level 0

**Use:** A continuous light backing across the later product chapters.

**CSS:** `background-image: radial-gradient(circle at 92% 12%, rgba(201, 210, 185, 0.48), rgba(0, 0, 0, 0) 34%), linear-gradient(rgba(246, 247, 244, 0.96), rgba(242, 241, 231, 0.98))`

**Observed:** Cloudy sage drifts in off the upper-right corner and dissolves into warm paper.

**Transfer:** Let consecutive split sections share one atmosphere rather than making striped bands.

#### Graphite device rim · level 2

**Use:** Near-black physical edge around a pale phone screen.

**CSS:** `background-image: linear-gradient(160deg, #2a2b26, #16170f 60%, #2a2b26); border-radius: 53px; padding: 7.1px`

**Observed:** A softly lit rim separates the upright face from the ambient background; use Device grounding beneath it.

**Transfer:** Match the rim thickness and corner scale to the object; do not add a freestanding mockup pedestal.

#### Oatmeal tile · level 1

**Use:** Flat backing for product fragments and resource links.

**CSS:** `background: #c5e4e6; border-radius: 23px`

**Observed:** Compact interface fragments use a slightly tighter radius than the editorial group. Lifted cards have a fine white top edge; plain tiles stay matte.

**Transfer:** Stage a readable detail on this warm neutral rather than putting all marketing copy in cards.

#### Feature flyout · level 3

**Use:** Expanded navigation only.

**CSS:** `background: #c5e4e6; border: 1px solid rgba(104, 110, 78, 0.1); border-radius: 24px; padding: 8px; display: grid; max-width: 780px`

**Observed:** Two columns of topic-plus-explanation links and a narrower secondary rail; a faint rule divides the rail, and muted sage highlights the selected or featured entry. Use Open menu lift.

**Transfer:** Keep site-wide links sparse and move richer page navigation into one grouped flyout.

#### Night-to-morning field · level 0

**Only for:** immersive product scenes

**Use:** An edge-to-edge atmosphere behind key product moments.

**CSS:** `background: radial-gradient(ellipse at 100% 100%, rgba(218, 177, 118, 0.56), rgba(218, 177, 118, 0) 65%), linear-gradient(140deg, rgb(43, 45, 30), rgb(83, 87, 64))`

**Observed:** Some scenes go near-black olive with a soft lift at the lower right; others warm to tobacco and amber at the corner. Pale headings, muted secondary phrases and reversed outline art follow the scene. Later scenes return to ink on paper.

**Transfer:** Use this gradient as a starting recipe, dimming or removing the amber for the darkest scene. Keep fog soft and text contrast readable; use the product's own progression rather than arbitrary color changes.

#### Olive editorial inset · level 1

**Only for:** specialist feature pages

**Use:** An occasional reassurance or statement of limits, not the close itself.

**CSS:** `background: #03696b; border-radius: 24px; padding: 54px; display: grid; grid-template-columns: auto 1fr; gap: 32px; align-items: center`

**Observed:** Cream-outline drawing at left and inset-heading plus inset-body stacked at right. The lighter sibling uses sage stone with dark type and 56px padding to explain product scope.

**Transfer:** Use one spacious inset for a point worth pausing on, with an illustration related to that point rather than a generic trust icon.

#### Preview notice · level 1

**Only for:** specialist product previews

**Use:** Visible limitation alongside example material.

**CSS:** `background: #e8d89b; border-radius: 12.5px; padding: 16.7px`

**Observed:** Place a small bright lemon status pill above the actual note inside the straw block. The opening itself uses a muted stone status pill and plain caveat copy instead.

**Transfer:** State what is a draft or example before the viewer can mistake it for a released feature.

## Components

### Fixed masthead

**Use:** Global navigation across the light page and the immersive scenes.

**CSS:** `height: 68px; position: fixed; top: 0px; width: 100%; background-color: rgba(246, 247, 244, 0.66); border-bottom: 1px solid rgba(29, 29, 27, 0.07); backdrop-filter: saturate(1.4) blur(14px)`

**Text style:** `nav` — Inter 500 · 14px/1.5

**Observed:** Small rounded wordmark left, plain links and a small chevron right within the Shared wrap; 24px link spacing. The feature control opens Feature flyout. Over the night scene the mark and text reverse and the glass darkens.

**States:** Declared: hover underline on navigation links and feature control; focus-visible on the feature control is a 2px olive outline with 4px offset.

### Store badge

**Use:** Default direct acquisition action for an app.

**CSS:** `display: flex; height: 52px; border-radius: 9px`

**Observed:** Use native badge artwork, not live marketing type. Black shaped rectangles with store glyph at left and a two-level wordmark at right; the pair has a 16px gap and matching visual height, not forced equal widths. A single badge is sufficient for a single platform.

**States:** Declared: hover and focus-visible add a 4px halo in rgba(29, 29, 27, 0.1).

### Outline route pill

**Use:** Secondary way into the product next to the direct action.

**CSS:** `background: transparent; color: #071416; border: 1px solid rgba(104, 110, 78, 0.1); border-radius: 9999px; height: 52px; padding: 0px 24px; display: flex; align-items: center; justify-content: center; gap: 8px`

**Text style:** `action` — Inter 500 · 15px/1.5

**Observed:** One short verb phrase followed by a text arrow. A related in-chapter action loses the capsule and takes a single underline rule with the arrow at the end.

**States:** Declared: hover adds rgba(29, 29, 27, 0.05) behind the pill.

### Lifted metric card

**Use:** Enlarge one observable reading in front of its original location in the device.

**CSS:** `background: #c5e4e6; border-top: 1px solid rgba(255, 255, 255, 0.5); border-radius: 21.6px; width: 400px; padding: 21.8px; display: flex; flex-direction: column; justify-content: space-between`

**Text style:** `measurement` — Figtree 500 · 58.2px/1 · tracking -0.045em

**Observed:** Small illustrated glyph at upper left, tiny round action at upper right, label and recency low at left and large tight figure low at right. The case itself stays upright behind the overlapping tile. The time-range variant uses a paler face, a short 8px yellow awning strip and a simple range diagram instead of a large figure.

### Accordion row

**Use:** Plain answers to real objections before the closing action.

**CSS:** `background: #c5e4e6; border-top: 1px solid rgba(255, 255, 255, 0.5); padding: 16px 24px`

**Text style:** `question` — Figtree 500 · 17px/1.06 · tracking -0.018em

**Observed:** Stack full-width rows 2px apart and round the outside corners of the first and last only. A left-aligned question and small right-edge chevron sit on the summary line; the answer expands directly below in detail type. The default list begins directly; the specialist list can have a paired heading.

### Utility footer

**Use:** A low-key end after the distinct call to action.

**CSS:** `border-top: 1px solid rgba(29, 29, 27, 0.07); padding: 32px 0px; color: #3f5a5c`

**Text style:** `note` — Inter 400 · 14px/1.5

**Observed:** Within the Shared wrap, start with a human copyright line; then wrap plain resource links in one or two rows; give smaller language links their own row and mark the current language in darker medium text.

**States:** Declared: hover underlines utility and language links.

### Ruled scene quote

**Only for:** immersive product scenes

**Use:** One situated piece of user proof beside the relevant demonstration.

**CSS:** `border-left: 1px solid #55564b; padding-left: 16px; max-width: 378.5px`

**Text style:** `scene-quote` — Inter 400 · 15px/1.65

**Observed:** Give the attribution its own smaller line. On dark scenes lighten the rule and quote with the rest of the stage.

### Proof strip

**Only for:** specialist feature pages

**Use:** Summarize a few specific benefits under a specialist hero; reuse the shell for short numbered prerequisites.

**CSS:** `background: rgba(104, 110, 78, 0.1); border: 1px solid rgba(104, 110, 78, 0.1); border-radius: 24px; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; overflow: hidden; box-shadow: 0px 20px 60px rgba(29, 29, 27, 0.06)`

**Text style:** `proof-title` — Figtree 500 · 18px/1.2

**Observed:** One outer frame, not three floating cards. Each interior cell is pale translucent sage at 86%, with a 24px inset and note-size copy beneath the title. Numbered setup variant uses a flatter frame and more compact copy.

### Resource tile

**Only for:** specialist resource grids

**Use:** Route readers to deeper guides.

**CSS:** `background: #c5e4e6; border-radius: 24px; padding: 24px; min-height: 224px`

**Text style:** `guide-title` — Figtree 500 · 22px/1.2

**Observed:** A black-line yellow-detail illustration high at left, open middle, title at bottom left and small chevron at bottom right. The grid uses rows of three wide and four narrower links at a common height.

### Origin card

**Only for:** origin stories

**Use:** Pair a material or illustration with the story behind it.

**CSS:** `background: rgba(246, 247, 244, 0.7); border: 1px solid rgba(104, 110, 78, 0.1); border-radius: 24px; padding: 32px; display: grid; grid-template-columns: 112px 1fr; align-items: center; gap: 24px`

**Text style:** `origin-title` — Figtree 500 · 24px/1.06 · tracking -0.018em

**Observed:** One artwork at left, heading and origin-body at right. A palette story uses a striped swatch over a row of small circular colors rather than a photo.

### Demo pause pill

**Only for:** wearable demonstrations

**Use:** A single control beneath the entire animated device group.

**CSS:** `background: #c5e4e6; color: #3f5a5c; border: 1px solid rgba(104, 110, 78, 0.1); border-radius: 9999px; padding: 10px 18px; height: 36px`

**Text style:** `pause-label` — Inter 500 · 14px/1

**Observed:** Centered below all three captions, visually weaker than a conversion action.

**States:** Declared: hover changes text to soft black; focus-visible uses a 2px olive outline and 2px offset.

### Underlined jump link

**Only for:** specialist feature previews

**Use:** Take the reader to a named area of a rich feature preview.

**CSS:** `color: #03696b; text-decoration: underline`

**Text style:** `detail` — Inter 400 · 15px/1.5

**Observed:** Group destinations in a horizontal row with 24px horizontal and 12px wrapping gaps rather than introducing extra buttons.

**States:** Declared: focus-visible uses a 2px olive outline and 6px offset.

## Imagery and graphics

### Upright product and floating detail

**Use:** A central object in the opening, then an action or output at readable scale during the story.

**Observed:** Head-on phone, rounded charcoal rim and creamy screen, a long soft grounding shadow, then a slightly overlapping matte card. In deeper light chapters, place a single complete artifact beside copy: a chart, list, paired control, or sample document. The one-page print example is almost white, with tiny olive rules and a slim shadow, not a phone inside a phone.

**Transfer:** Use actual UI or draw one plausible finished state from the new product. For a physical object use a clean frontal rendering and a cutaway tile with one useful detail. Keep samples specific and legible rather than adding floating generic notifications.

**Build:** On desktop start with the 312px × 678px Graphite device rim specimen and pale inner face inset about 7px. In the split scene shrink the shell to about 262px × 569px and place a 400px × 189px Lifted metric card in front of it, shifted by roughly half the card width toward the copy without crossing into text. Give the card a diffuse shadow of rgba(12, 13, 9, 0.34) at 0px 22px 44px and a contact shadow of rgba(12, 13, 9, 0.18) at 0px 2px 5px.

### Pocket sketchbook

**Use:** A mandatory family of small visual accents: dense opening apron, sparse scene characters and occasional spot icon.

**Observed:** Toys, animals, fruit and human figures look like slightly wobbly pen drawings with dot eyes, open interiors and one yellow detail. Clusters flank the lower phone, grow denser out toward the edges and get cut by the viewport. Isolated scene figures can be larger, including figures peeking in from the side. The drawing line turns chalk over dark olive.

**Transfer:** Choose artifacts or characters from the new user's daily routine. A half-dozen original silhouettes, varied in scale and repeated with a few different rotations, are enough for the apron. Draw recognizable objects, not confetti glyphs.

**Build:** Use simple SVG silhouettes on transparent backing with a suggested viewBox of 0 0 64 64, 2px–3px round ink strokes and round joins, a few solid dots and a single #06e9ed fill per drawing. Build two loose bottom clusters around the central object; mix 42px–72px drawings with a few near 110px, rotate them slightly, overlap a few of the outlines, and clip at side and bottom edges. Keep the center open; float only a few small motifs above the cluster. Replace ink with chalk in the darkest scenes.

### Time rail and ambient light

**Only for:** immersive product scenes

**Use:** A subtle indication that scenes belong to the same unfolding story.

**Observed:** Short horizontal ticks march down the far right; a longer tick and tiny time label mark the moment. The background shifts from night olive and warm corner light toward morning paper; labels and line drawings reverse with it.

**Transfer:** Use a sequence that fits the new product: moments, readings or steps. Keep it marginal so it does not read like primary navigation.

**Build:** On Night-to-morning field overlay an absolutely positioned narrow right rail, inset about 24px, with suggested 1px ticks every 32px at roughly 20% foreground opacity. Extend the current tick to about 22px and right-align an 11px text label immediately before it. Make the ambient gradient at least half the width and keep it behind the entire stage, never an isolated glowing blob.

### Word sculpture

**Only for:** long-form product storytelling

**Use:** A full-scale typographic pause between demonstration scenes.

**Observed:** A short benefit statement built as capital-letter artwork in a wide, approximately 306px-tall area, with explanatory copy standing alone below it.

**Transfer:** Use one truthful short promise, not a wall of slogans. Make the words themselves the art; retain a real accessible heading.

**Build:** As a viable construction, set the phrases as separate rows of tightly arranged 62px Figtree 500 uppercase letters in a centered SVG or HTML composition. Use two or three lines within a 306px art area and a clear 45px separation before the narrow support text. Keep forms opaque and contrast high; the statement should survive with no animation.

### Serving still life

**Only for:** specialist visual catalogues

**Use:** Illustrate a real example inside a preview card, not as a full-bleed hero.

**Observed:** Square overhead view, a single sage divided dish on mottled pale stone, soft lateral shadow, small warm pool of food color. Larger image sits inset with rounded corners; matching thumbnails repeat in list views.

**Transfer:** Photograph or render one result or material from above on chalky neutral texture. Use diffuse side light, a single focal object and restrained color; label illustrative examples plainly.

### Wearable case

**Only for:** wearable demonstrations

**Use:** A hardware-specific display in a specialist opening and its three-task demonstration.

**Observed:** Dark olive curved bezel, black front glass, thin ridged side crown and broad low shadow. Large hero case is shown without a band; tiny outlined sparkles sit apart from it. Later figures repeat smaller hardware at equal scale, with the active example visually strongest.

**Transfer:** Use a straight-on compact hardware silhouette and one action per face. Keep the hardware finish matte; leave empty air around all three objects.

**Build:** Set the hero shell to 300px × 358px, 78px corner radius and 16.5px inset; use a 170deg olive-black gradient and black inner screen with 60px radius. Add a narrow right-side crown with alternating 2px muted-olive ridges. Add a 1px inset highlight in rgba(255, 255, 255, 0.09) and a 0px 24px 48px shadow in rgba(29, 29, 27, 0.18). Set the trio shells to 228px × 272px and keep the same proportions.

### Origin-story landscape

**Only for:** origin stories

**Use:** A broad drawn tableau below the opening heading pair, plus miniature mementos in cards.

**Observed:** Black line characters, smiling sun and tree, toys and a loose curved ground line on open sage paper; yellow on a bag, bow or fruit, with no solid illustration panel behind. The illustration is about 1100px wide by 692px high.

**Transfer:** Make a single scene of where the product came from, then select a few genuine objects from that scene as card illustrations.

**Build:** Use an SVG with an 1100 × 692 viewBox, a gently bent ground path toward the lower third, a few grounded silhouettes and one floating motif. Draw with rounded irregular ink paths, little dot eyes if applicable, and just a few flat lemon shapes. In a material card, a 96px × 56px swatch with 16px corners can repeat 12px lemon and 12px white vertical bands above 12px palette dots.

### Icons

**Observed:** Decorative icons are drawn silhouettes, often shown at 44px or 72px, with localized yellow fill. Functional controls are much quieter: a 14px navigation chevron, compact 17px–20px rounded stroke symbols around 1.8px, and the plain right arrow on directional routes.

**Transfer:** Keep the two families distinct: hand-drawn motifs tell the story, and tiny monochrome affordances tell the reader what can be done.

## Section recipes

How recurring sections are built.

### First screen: Object rising through the sketchbook

**Observed:** On Sage paper under Fixed masthead, center two 58px hero lines starting 112px from the page top, within roughly the middle third. Put a roughly 477px-wide 18px lede 16px beneath, then a 32px gap to Store badge pair and Outline route pill in a 52px row. Add the 14px reassurance 16px below. The back-to-front stack is ambient paper, clipped Pocket sketchbook clusters at the lower edges, then the graphite-rim object centered in front, with the copy and actions clear above all art. The phone starts around y490 and takes about 22% of viewport width; the first 900px contain the whole message, all actions and the upper 410px of the object, plus the first dense edge doodles. Its lower portion and the rest of the apron continue below the fold.

**Transfer:** For the default landing page, make the promise and actions readable first, then let a real product object or a purpose-built sample output rise beneath them. Specialist feature openings instead use the 84px left-aligned specialist-hero, 13px dot-led topic, 21px lede and an upright object on the right; either a store action and compatibility note, or notice text and underlined jump links. Origin stories keep the 84px statement but pair the prose on the right and put the wide drawn landscape below both columns.

**Avoid:** Do not put the object beside the default headline, fill the first screen with an oversized slogan, or put the line drawings behind the text.

**Text style:** `hero` — Figtree 500 · 58px/1.06 · tracking -0.022em

### Paced product moment

**Observed:** Story stage sits inside a viewport-height sticky scene. Night-to-morning field, Time rail and ambient light, and sparse Pocket sketchbook accents sit behind paired copy and device. Lead the 11px eyebrow with a short hairline and 12px gap, leave about 36px to the two-tone scene-heading, then 27px to the roughly 408px-wide scene-body. A Lifted metric card may interrupt the phone silhouette on the side toward the reading column. A compact scene quote or caption adds context without a testimonial grid.

**Transfer:** Pick a few tangible moments and attach one product detail to each. Set one true final phrase in a quieter tone. Use lighter scenes as the story returns to daylight; one still composition can convey the same moment without scroll choreography.

**Text style:** `scene-heading` — Figtree 500 · 69.1px/0.98 · tracking -0.035em

### Quiet depth chapter

**Observed:** Deep chapter wash carries multiple chapters. In each Deep chapter grid, pair a narrow eyebrow, chapter-heading and body with a much wider unboxed demonstration; typically 116px vertical padding and 14px then 24px in the text stack. Specialist chapters may instead put the heading and paragraphs in a paired header above two adjacent demos, or a centered short lead above a narrow example.

**Transfer:** Use a finished sample, alternate viewpoints or an isolated output. Alternate emphasis as the material requires without turning the chapters into a uniform feature-card grid.

**Text style:** `chapter-heading` — Figtree 500 · 52px/1.02 · tracking -0.028em

### One last useful sentence

**Observed:** Default closing is on Sage paper, with 168px breathing room above and below. Put a centered two-line close over Store badge actions at 32px and a single note another 16px below; Utility footer is separate. Specialist close is slightly larger, uses 24px internal spacing and 112px below. The wearable version is only the line and one badge. The preview version starts with a yellow spot drawing, states availability before two badges and puts a scope note below. The origin version has an inline human support link before two badges and begins with 96px top padding.

**Transfer:** End with one concrete statement about access or the first step, echo the conversion action and keep any necessary caveat adjacent. Carry the lighter paper through to the footer, even when an olive editorial inset comes just before the close.

**Text style:** `close` — Figtree 500 · 50px/1.06 · tracking -0.018em

### Benefit in letterforms

**Only for:** long-form product storytelling

**Observed:** Word sculpture occupies the full working width of a scene with a centered, roughly 600px copy measure beneath it, rather than an ordinary split demonstration.

**Transfer:** Make the offer or most distinctive promise a visual object once; don't rely on animation to make it comprehensible.

**Text style:** `word-block` — Figtree 500 · 62px/1.5

### Specialist heading pair and proof

**Only for:** specialist feature and origin-story pages

**Observed:** Paired-heading left, short lede on the right, then the content occupies the shared width. For wearable demos, three equally spaced figures follow after 56px, with 32px column gaps, 20px centered titles and 15px descriptions; Demo pause pill sits below. For an origin story, follow the pair with Origin grid and Origin card. For an FAQ use Accordion row.

**Transfer:** Put the context beside the headline instead of centering it; vary what follows according to whether the reader needs a proof, a story or an answer.

**Text style:** `paired-heading` — Figtree 500 · 64px/1.06 · tracking -0.018em

## Page flow

**Storyline:** Plain promise → recognizable product proof → selected real-use chapters → clarity on limits or setup → spare centered action → human utility footer.

### Broad product landing and deep tour

1. **Promise and access** — Centered opening promise, direct downloads and a secondary route into the product.
2. **Product demonstration** — Timed, alternating split scenes with enlarged interface fragments, an in-context quote and a typographic offer interlude.
3. **Capability chapters** — Light alternating spreads with individual artifacts, comparison states and smaller examples.
4. **Objection handling** — Unadorned grouped accordion.
5. **Closing call** — Two-line setup reassurance, two badges and one practical note; then the ruled utility footer.

**Transfer:** Use the cinematic moments for the few benefits with memorable real situations; keep the longer catalogue lighter and easier to scan.

### Deep preview of a particular capability with practical examples and explicit boundaries

1. **Promise and availability** — Split hero with topic, status and in-page jump links; three-cell benefit strip below.
2. **Practice and proof** — Alternate split text and working examples with paired headers above wider demonstrations; include one document, catalogue or deliverable at readable scale.
3. **Deeper guidance** — Illustrated resource tiles and a narrow worked example; use status notes beside drafts.
4. **Scope and objections** — Olive editorial inset followed by a paired FAQ introduction and accordion.
5. **Closing call** — One spot drawing, two-line invitation, availability copy, platform badges and a caveat, followed by the utility footer.

**Transfer:** Give a preview its own honest vocabulary, and make the journey navigable rather than disguising it as a sales funnel.

### Explain a compact companion product and how it connects to the main one

1. **Promise and compatibility** — Split hero with a single hardware object, platform badge and compatibility note; three joined benefits beneath.
2. **Product demonstration** — Paired heading followed by a trio of single-task device figures and a shared pause control.
3. **Scope and onboarding** — Sage editorial inset about what belongs on the device, followed by a numbered three-cell setup strip.
4. **Trust** — Olive inset with reversed illustration and plain explanation of how the connection works.
5. **Closing call** — Spare two-line headline and the single platform badge before the utility footer.

**Transfer:** Show the companion device doing fewer things well. Explain the handoff without requiring an FAQ when a short note suffices.

### Connect the maker's story to material details in the product

1. **Human origin** — Large left headline, prose to its right and a wide hand-drawn setting below.
2. **Concrete proof** — Paired section intro and a two-column set of small visual stories, including a material swatch.
3. **Closing call** — Centered statement of access and care, support link and two store badges; then the shared utility footer.

**Transfer:** Start with one true personal or material fact; show how it became a design choice instead of writing a mission manifesto.

## Writing

Warm by being specific, not by praising itself. It sounds like an attentive maker describing what happens in a real situation, including what the product won't do.

**Do not copy:** Do not reuse Gaia's illustrations, brand marks, story characters, family details, testimonials, interoperability claims, feature counts or commercial promises. Store badges are appropriate only when they are the actual authorized destination. The quoted lines here illustrate sentence craft, not reusable claims. The examples below show the pattern only; write new copy for the new product.

- **Addressing the reader:** Speak directly to you about what you see or can do. The product usually has its own name or is referred to as the app; reserve we and our for genuine maker stories.
- **Rhythm:** Compact sentence-case headlines, often two thoughts with a full stop or a comma. Follow with short direct sentences, then a longer one if needed to describe a setting or condition. No exclamation marks.

| Role | Pattern | Typical length | Examples of the pattern |
| --- | --- | --- | --- |
| Hero headline | Plain product promise or a concrete moment plus the convenience gained. | 4–10 words | “Free baby tracker for every caregiver.”<br>“The 3am feed, logged from your wrist.” |
| Scene heading | Name the action, then put control back with the reader in a second clause. | 4–9 words | “Skip the nap math. Keep your judgment.” |
| Supporting line | Say what the tool does in concrete verbs before explaining the edge cases. | One to three sentences | “Find foods to try and plan the week’s meals.” |
| Secondary action | Lead with the verb and the actual destination or object. | 3–6 words | “Bring your history”<br>“See the recipes” |
| Scope or trust | Name a boundary without casting it as a disappointment. Contrast a real record with a goal or score. | One short heading, one plain paragraph | “A record, not a race.”<br>“Your sign-in stays between your devices.” |
| Closing line | State the first-step cost or effort in an ordinary sentence, with a human touch only if earned. | 4–9 words | “Free, and about a minute to set up.”<br>“Free, and made with care.” |

**Words and phrasing to use:** see; keep; bring; at a glance; one tap; at your own pace; not a score

**Avoid:** revolutionary; effortless magic; supercharge; crush your goals; unlock your full potential; act now

**Rules:**

- Explain in the order the reader does things: what they tap, what appears, and what gets saved or shared.
- Let a true measurement, short time stamp or ordinary domestic detail do the work of a broad adjective.
- Lead FAQ answers with the yes, no or not yet. Put real release or example status beside the feature, not just in a footer.
- Promise a useful action or outcome, not a better kind of person. Use numbers to describe records, not to grade the reader.

## Do's and Don'ts

### Do

- Keep Figtree display weights at 500, even at 69.1px.
- Use a 20px inset inside the 1140px wrap so the main edges align.
- Let the fixed 68px masthead take on the light or dark of the current scene.
- Set accent drawings on the page field, with one small yellow detail per motif.
- Use matched 52px acquisition and secondary-action heights in the default opening.
- Keep the 12px device caption about a single visible event, not a second product pitch.
- Reserve the 24px outer corners of an accordion for the whole group.
- Let the closing action breathe before switching to the 32px-padded utility footer.

### Don't

- Don't substitute a white page with gray SaaS tiles for the cyan-to-chalk field.
- Don't use Passry cyan for whole card backgrounds or long headings.
- Don't bold the last line of a scene headline; change its tone instead.
- Don't apply the 84px specialist scale to every section lead.
- Don't use a stack of equal-size floating cards where one product detail needs to dominate.
- Don't put device shadows on matte FAQ rows or origin cards.
- Don't turn the closing sentence into a giant gradient banner or a second feature grid.
- Don't put giant sitemap headings and dark footer columns below the small closing actions.

## Motion and responsive

### Motion

**Observed:**

- The story stages use a sticky viewport-height inner scene. The light masthead declares a 0.3s linear background and border transition; the store-badge halo declares 0.32s cubic-bezier(0.16, 1, 0.3, 1).
- A 10s ease-in-out repeating glint is declared for wearable hardware. The wearable demo group provides a shared pause button.

**Transfer:**

- Use motion to hand attention from the whole object to its one relevant detail, not to keep every doodle moving. A static version should preserve the layered scene, readable titles and captions.

**Unknown:**

- Exact scroll sequencing, drawing and letter-block choreography are not specified.

### Responsive

**Observed:**

- Desktop composition uses the shared padded wrap. Width breakpoints are declared at 360px, 400px, 600px, 620px, 760px, 860px, 861px, 900px and 1180px.

**Transfer:**

- On narrow screens keep the default stack centered and wrap badges before shrinking their artwork. Compress the apron at the sides before moving drawings near copy. For narrow split scenes, place copy before the product and keep the enlarged detail inside the device group. Replace the edge rail with a small stage label if the rail crowds the content.

**Unknown:**

- The exact narrow-screen changes, threshold assignments and behavior of sticky scenes there are not specified.

## How to use this guide

1. Start from the Essentials and the first-screen recipe; where the guide offers variants, use the default named for a new marketing page.
2. Plan the page before building: map your content onto the section recipes and page flow, then check the plan against the Do's and Don'ts.
3. Build with the tokens and component specs; recreate signature graphics with their build recipes instead of generic decoration, and use the named font substitutes if a font is unavailable.
4. Render the page at desktop and mobile widths, compare it with the Essentials and the Don'ts, and fix the differences before you finish.
