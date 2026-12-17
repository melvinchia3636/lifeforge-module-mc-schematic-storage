// Breaks a material down into the raw resources needed to craft it, using the
// bundled crafting recipe table. Counts are scaled to the number of items and
// rounded up at the end so the result is the amount a player has to gather.
import type { MaterialCount } from './materials'

export interface CraftingRecipe {
  /** How many items one craft of the recipe produces. */
  count: number
  /** Required items and how many of each the recipe consumes. */
  ingredients: Record<string, number>
}

export type RecipeTable = Record<string, CraftingRecipe[]>

const isReversibleConversion = (
  id: string,
  recipe: CraftingRecipe,
  table: RecipeTable
): boolean => {
  const entries = Object.entries(recipe.ingredients)

  if (entries.length !== 1) {
    return false
  }

  const [entry] = entries

  if (!entry) {
    return false
  }

  const [ingredientId, needed] = entry

  if (recipe.count === 1 && needed === 1) {
    return false
  }

  // Storage conversions (logs/blocks/ingots/nuggets/wool/string/...) have a
  // reverse recipe. Following them would cycle, and they don't turn an item
  // into a more raw material.
  return (table[ingredientId] ?? []).some(
    reverse =>
      Object.keys(reverse.ingredients).length === 1 &&
      reverse.ingredients[id] !== undefined
  )
}

const hasBlockIngredient = (recipe: CraftingRecipe): boolean =>
  Object.keys(recipe.ingredients).some(id => id.endsWith('_block'))

const compareRecipes = (a: CraftingRecipe, b: CraftingRecipe): number => {
  const blockDifference =
    Number(hasBlockIngredient(a)) - Number(hasBlockIngredient(b))

  if (blockDifference !== 0) {
    return blockDifference
  }

  const distinctDifference =
    Object.keys(a.ingredients).length - Object.keys(b.ingredients).length

  if (distinctDifference !== 0) {
    return distinctDifference
  }

  const total = (recipe: CraftingRecipe) =>
    Object.values(recipe.ingredients).reduce((sum, n) => sum + n, 0)

  return total(a) - total(b)
}

function selectRecipe(id: string, table: RecipeTable): CraftingRecipe | null {
  const candidates = (table[id] ?? []).filter(
    recipe => !isReversibleConversion(id, recipe, table)
  )

  if (candidates.length === 0) {
    return null
  }

  return [...candidates].sort(compareRecipes)[0] ?? null
}

function collapse(
  id: string,
  amount: number,
  table: RecipeTable,
  selected: Map<string, CraftingRecipe | null>,
  stack: Set<string>,
  raw: Map<string, number>
): void {
  let recipe = selected.get(id)

  if (recipe === undefined) {
    recipe = selectRecipe(id, table)
    selected.set(id, recipe)
  }

  if (!recipe || stack.has(id)) {
    raw.set(id, (raw.get(id) ?? 0) + amount)

    return
  }

  const multiplier = amount / Math.max(recipe.count, 1)
  const nextStack = new Set(stack).add(id)

  for (const [ingredientId, needed] of Object.entries(recipe.ingredients)) {
    collapse(ingredientId, multiplier * needed, table, selected, nextStack, raw)
  }
}

/**
 * Resolves the raw resources required to craft `count` of a material. The
 * result is sorted by count descending, then id ascending, and is empty when
 * the material has no crafting recipe.
 */
export function summarizeRawMaterials(
  id: string,
  count: number,
  table: RecipeTable
): MaterialCount[] {
  const selected = new Map<string, CraftingRecipe | null>()
  const raw = new Map<string, number>()

  collapse(id, count, table, selected, new Set(), raw)

  if (raw.size === 1 && raw.has(id)) {
    return []
  }

  return [...raw.entries()]
    .map(([rawId, amount]) => ({
      id: rawId,
      count: Math.ceil(amount - 1e-9)
    }))
    .sort((a, b) => b.count - a.count || a.id.localeCompare(b.id))
}
