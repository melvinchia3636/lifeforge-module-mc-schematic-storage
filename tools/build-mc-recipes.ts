// Builds the compact crafting-recipe table used to break materials down into
// their raw resources in the browser. Run with `pnpm recipes` (or
// `node tools/build-mc-recipes.ts 26.3`).
//
// Only shaped and shapeless crafting recipes are kept; tag and alternative
// ingredients are resolved to a single representative item so every raw
// material has an icon and a name.

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const MODULE_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '..'
)
const VERSION = process.argv[2] ?? '26.3'
const CACHE_DIR = path.join(MODULE_ROOT, '.cache', 'mc-recipes')
const TARBALL = path.join(CACHE_DIR, `data-${VERSION}.tar.gz`)
const EXTRACTED = path.join(CACHE_DIR, `extracted-${VERSION}`)
const OUTPUT_DIR = path.join(MODULE_ROOT, 'client', 'src', 'assets')
const OUTPUT = path.join(OUTPUT_DIR, `recipes-${VERSION}.json`)

const TAG = `${VERSION}-data`
const URL = `https://codeload.github.com/misode/mcmeta/tar.gz/refs/tags/${TAG}`

const info = message => console.log(`[recipes] ${message}`)

async function download() {
  if (fs.existsSync(TARBALL) && fs.statSync(TARBALL).size > 0) {
    info(`using cached ${path.basename(TARBALL)}`)

    return
  }

  info(`downloading ${TAG}`)

  const response = await fetch(URL)

  if (!response.ok) {
    throw new Error(`Failed to download ${URL}: ${response.status}`)
  }

  fs.mkdirSync(CACHE_DIR, { recursive: true })
  fs.writeFileSync(TARBALL, Buffer.from(await response.arrayBuffer()))
}

function extract() {
  fs.rmSync(EXTRACTED, { force: true, recursive: true })
  fs.mkdirSync(EXTRACTED, { recursive: true })

  info('extracting')

  const root = `mcmeta-${VERSION}-data`

  execFileSync('tar', [
    '-xzf',
    TARBALL,
    '-C',
    EXTRACTED,
    `${root}/data/minecraft/recipe`,
    `${root}/data/minecraft/tags/item`
  ])

  return path.join(EXTRACTED, root, 'data', 'minecraft')
}

const stripNamespace = name =>
  name.startsWith('minecraft:') ? name.slice('minecraft:'.length) : name

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'))
}

function loadTags(minecraftRoot) {
  const tags = new Map()
  const dir = path.join(minecraftRoot, 'tags', 'item')

  for (const name of fs.readdirSync(dir)) {
    if (!name.endsWith('.json')) {
      continue
    }

    tags.set(name.slice(0, -'.json'.length), readJson(path.join(dir, name)))
  }

  return tags
}

/**
 * Resolves an ingredient entry (tag reference, item id, or list of either) to
 * one representative item id.
 */
function resolveIngredient(entry, tags, seen = new Set()) {
  if (Array.isArray(entry)) {
    for (const alternative of entry) {
      const resolved = resolveIngredient(alternative, tags, seen)

      if (resolved) {
        return resolved
      }
    }

    return null
  }

  if (typeof entry !== 'string') {
    return null
  }

  if (entry.startsWith('#')) {
    const tagName = stripNamespace(entry.slice(1))

    if (seen.has(tagName)) {
      return null
    }

    const nextSeen = new Set(seen).add(tagName)
    const tag = tags.get(tagName)

    for (const value of tag?.values ?? []) {
      const id = typeof value === 'string' ? value : value?.id

      if (!id) {
        continue
      }

      const resolved = resolveIngredient(id, tags, nextSeen)

      if (resolved) {
        return resolved
      }
    }

    return null
  }

  return stripNamespace(entry)
}

function collectIngredients(recipe, tags) {
  const counts = new Map()

  const add = (entry, amount) => {
    const id = resolveIngredient(entry, tags)

    if (!id) {
      return
    }

    counts.set(id, (counts.get(id) ?? 0) + amount)
  }

  if (recipe.type === 'minecraft:crafting_shaped') {
    for (const row of recipe.pattern ?? []) {
      for (const symbol of row) {
        if (symbol === ' ') {
          continue
        }

        add(recipe.key?.[symbol], 1)
      }
    }
  } else {
    for (const ingredient of recipe.ingredients ?? []) {
      add(ingredient, 1)
    }
  }

  return Object.fromEntries(
    [...counts.entries()].sort(([a], [b]) => a.localeCompare(b))
  )
}

await download()

const minecraftRoot = extract()
const tags = loadTags(minecraftRoot)
const recipeDir = path.join(minecraftRoot, 'recipe')
const recipes = {}

for (const file of fs.readdirSync(recipeDir).sort()) {
  if (!file.endsWith('.json')) {
    continue
  }

  const recipeFile = path.join(recipeDir, file)

  if (!fs.statSync(recipeFile).isFile()) {
    continue
  }

  const recipe = readJson(recipeFile)

  if (
    recipe.type !== 'minecraft:crafting_shaped' &&
    recipe.type !== 'minecraft:crafting_shapeless'
  ) {
    continue
  }

  const ingredients = collectIngredients(recipe, tags)

  if (Object.keys(ingredients).length === 0) {
    continue
  }

  const resultId = stripNamespace(recipe.result.id)
  const entry = {
    count: recipe.result.count ?? 1,
    ingredients
  }

  ;(recipes[resultId] ??= []).push(entry)
}

fs.mkdirSync(OUTPUT_DIR, { recursive: true })
fs.writeFileSync(
  OUTPUT,
  JSON.stringify(
    Object.fromEntries(
      Object.entries(recipes).sort(([a], [b]) => a.localeCompare(b))
    ),
    null,
    0
  ) + '\n'
)

info(
  `wrote ${path.relative(MODULE_ROOT, OUTPUT)} (${Object.keys(recipes).length} results, ${Object.values(recipes).flat().length} recipes)`
)
