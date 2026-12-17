# OrigamiKit — One Square. Twelve Little Wonders.

A fold-along origami studio in a single page. No glue, no scissors, no sign-up — pick a model, follow the animated crease map step by step, and log it on your shelf.

**Live:** https://abhiramunni.github.io/origamikit/

## What it does

- **Finder** — two questions (who is it for, how long have you got) point at one model, so you start folding instead of browsing.
- **Fold-along studio** — 12 models with plain-language steps and a growing crease map using real diagram notation: dashed lines are valley folds, dash-dot lines are mountain folds. Includes a practice timer and progress dots.
- **The shelf** — all 12 models honestly graded (easy / medium / hard) with time, paper size and step count; filter, star favourites, and see what you have already folded.
- **Paper lab** — every model keeps a fixed share of its paper (a crane keeps ~90% as wingspan). Enter your sheet size to see the finished size, or enter a target size to get the paper you need, the nearest standard sheet, and the pack maths for a whole garland.
- **Crease basics** — the six folds (valley, mountain, squash, petal, reverse, sink) that explain every origami diagram ever printed.
- **Senbazuru counter** — track your 1,000-crane wish with a daily-rate finish-date estimate.
- **Quiz** — eight questions on folds, notation and origami history, with explanations.
- **Guides** — paper choice, neat-fold rules, rescuing mistakes, teaching a child, and gifting ideas.
- **Shelf log** — folded models with dates, a copyable plain-words summary, and a two-tap erase. Everything is stored only in your browser (localStorage).

## The 12 models

Dart Plane, Paper Boat, Drinking Cup, Paper Heart, Samurai Helmet (kabuto), Jumping Frog, Butterfly, Masu Box, Tulip, Paper Fox, Paper Crane, Lucky Star.

## Hand-checked example

Crane from a 15 cm sheet: 15 × 0.9 = **13.5 cm wingspan**. Want a 27 cm wingspan? 27 ÷ 0.9 = **30 cm paper** — exactly a standard sheet. Making 20 cranes from a 100-sheet pack at ₹199: paper cost rounds to **₹40**, with **80 spare sheets**.

## Tech

Single self-contained `index.html` (plus two photos), Fraunces + Inter, warm editorial palette (ivory paper, espresso ink, bronze/amber/terracotta), cinematic folding-paper intro with tap-to-skip, Ken Burns photography, localStorage only. No backend, no account, no tracking.

## QA

76/76 headless jsdom assertions (`qa-test.js`), `node --check` clean, zero uncaught JS errors, zero pictographic emoji.

## Licence

MIT — see `LICENSE`.
