import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

const recipe = `The Dorm-Raid Green Egg Scramble

Ingredients (1 serving):
- 2 eggs
- 100 g Greek yogurt
- 1 slice bread
- 40 g frozen spinach
- 1 tsp butter or oil
- Salt, pepper and a pinch of chilli flakes

Steps:
1. Heat the butter in a pan over medium heat (1 min).
2. Add the frozen spinach and cook until thawed and sizzling, about 2 min.
3. Beat the eggs with salt and pepper, pour into the pan.
4. Stir gently for 2 min until just set, soft and creamy.
5. Toast the bread while the eggs finish (2 min).
6. Pile the scramble on the toast, top with a cool dollop of yogurt and chilli flakes.

Protein: about 26 g per serving. Total time: 10 minutes.
`;

writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
