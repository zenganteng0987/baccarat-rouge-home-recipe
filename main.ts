import { mkdirSync, writeFileSync } from "node:fs";

const entry = `BR540-inspired spray, 10ml (original, from public notes)
Buy from a perfumery supplier: ambroxan (ambergris note); Iso E Super (amberwood); ethyl maltol (sugar-cane sweetness); fir balsam; cedarwood; jasmine, oakmoss and saffron absolutes (or Safraleine); perfumer's alcohol.
Drops (20/ml; % = dilution in alcohol): ambroxan 10% 12, Iso E Super neat 8, ethyl maltol 10% 5, cedarwood 4, fir balsam 50% 3, jasmine abs. 10% 3, saffron 10% 2, oakmoss abs. 10% 1 = 38 drops, about 1.9ml.
Dissolve ambroxan and ethyl maltol in gently warmed alcohol; add fir, cedar and oakmoss, then Iso E Super, jasmine and saffron last. Top to 10ml (about 19% blend); shake.
Macerate sealed, dark and cool, 3-4 weeks, shaking daily in week 1; settled when sharp saffron melts into airy sweet amber and no crystals remain. Chill and filter if cloudy.
Patch-test 24h and stop if irritated; never use neat or on broken skin. Wear 1-2 sprays on pulse points, do not rub. Store labelled, dark and cool; use within a year.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
