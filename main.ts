// One Pack, One Seriously Upgraded Bowl — noodle upgrade recipe writer.
// Writes the final 998-char recipe into the competition output dir.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const recipe = `MISO-BUTTER NOODLE BOWL (1 pack)
Broth: 350 ml water, 1/2 tsp chicken stock powder, 1 tsp white miso, 1 grated garlic clove, 1 tsp sesame oil, 5 g cold butter.
Protein: 80 g chicken thigh, thin, tossed in 1/2 tsp soy + pinch cornstarch.
Veg: 40 g napa cabbage, 30 g enoki, 20 g carrot.
Egg: 1 soft-boiled 6 min at 90 C, ice bath.
Toppings: 1 tbsp fried shallots, 1/2 nori sheet, spring onion, 3 drops chilli oil.

STEPS
1. Boil egg 6 min, ice bath, peel.
2. Sear chicken, 180 C, 3 min per side; rest.
3. Stir-fry cabbage+carrot 90 sec, enoki 30 sec.
4. Simmer broth 4 min with seasoning packet, miso, garlic, sesame oil.
5. Noodles exactly 2 min; pull while springy.
6. Build: broth, noodles, veg, chicken, swirl butter, egg, toppings.

VARIATIONS
A) Richer: swap chicken for 60 g bacon lardons.
B) Cold: chill noodles, 1 tsp rice vinegar.

TIPS (never soggy)
1. Noodles 2 min; carryover heat finishes.
2. Veg seared hot and fast, never boiled.
3. Toppings at the table; broth piping hot; eat fast.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dirname(`${outDir}/entry.txt`), { recursive: true });
writeFileSync(`${outDir}/entry.txt`, recipe);
console.log("wrote", `${outDir}/entry.txt`, recipe.length, "chars");
