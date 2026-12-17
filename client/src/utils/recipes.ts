import type { RecipeTable } from '../../../lib/recipes'
import { summarizeRawMaterials as summarize } from '../../../lib/recipes'
import recipes from '../assets/recipes-26.3.json'

const RECIPE_TABLE = recipes as unknown as RecipeTable

const cache = new Map<string, ReturnType<typeof summarize>>()

export function summarizeRawMaterials(
  id: string,
  count: number
): ReturnType<typeof summarize> {
  const key = `${id}:${count}`
  const cached = cache.get(key)

  if (cached) {
    return cached
  }

  const result = summarize(id, count, RECIPE_TABLE)

  cache.set(key, result)

  return result
}

export type { MaterialCount as RawMaterialCount } from '../../../lib/materials'
