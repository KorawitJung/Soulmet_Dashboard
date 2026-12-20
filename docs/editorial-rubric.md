# Editorial score rubric (0-10)

Why: `editorial` in `assets/brands-db.js` is a single subjective number, and the price x editorial map (and the "gap" it shows) depends on it. This rubric makes it repeatable: 5 criteria, each 0-2, summed to 0-10, scored **independently by at least 2 people**.

Score only what you can see on the brand's own website, Instagram or packshots. Do not use price, prestige, or how much you like the scent. Do not look at the current score or the other rater's sheet before you finish.

| Criterion | 0 | 1 | 2 |
|---|---|---|---|
| **concept** - a specific idea beyond "smells nice" | none, or a pure product list | generic claim (wellness, luxury, natural, cute) | a specific, nameable idea you could explain in one sentence to someone else |
| **visual** - identity and packaging | generic / looks like a white-label | tidy and consistent | recognisable at a glance even without the logo |
| **story** - scent narrative | no description of the scent | note list only | named perfumer/creator or a real narrative per scent |
| **craft** - materials and transparency | nothing stated | some detail (concentration, ingredients or origin) | clear detail on several of: concentration, ingredients, materials, origin, refill system |
| **voice** - content and tone | no content or inconsistent | consistent but generic | distinct, consistent tone and image quality across web and social |

## Calibrate first (15 minutes)
1. Both raters score the same 3 anchor brands together and discuss: Moshi Moshi (expected low), Hanky House (mid), Copenn (high).
2. Then score the rest alone.

## Process
```bash
node scripts/rating-template.mjs > ratings/rater-<name>.csv     # one per rater; fill concept..voice with 0, 1 or 2
node scripts/merge-ratings.mjs ratings/rater-*.csv               # needs >= 2 files
```
Leave a brand's row blank if you cannot find enough public information; blank rows are skipped, and only brands rated by everyone are compared.

## Reading the report
- **Rater agreement (Spearman rho):** about 0.7+ is workable; lower means the rubric wording or calibration needs another pass.
- **Spread >= 3:** the raters disagree strongly on that brand. Discuss and re-score before using it.
- **Rubric vs current editorial:** a low correlation means the old scores should not be trusted for positioning decisions.
- **Gap check:** the report prints whether any brand under ฿1,000 scores >= 7.5 under the old and the new scores. That is the claim behind the "accessible editorial" position.

Limits: the rubric total is on a 0-10 scale but is not the same measurement as the old score; compare rankings, and replace `editorial` in the database only after the raters agree. Public information is also a proxy for design quality, not proof of it.
