import crypto from "node:crypto"
import type {
  MealieRecipe, MealieIngredient, IngredientMatch, EstimateResult, NutritionPatch,
  NutrientSet, MealieNutrition,
} from "../types.js"
import { config } from "../config.js"
import { convertToGrams } from "./unit-converter.js"
import { lookupNutrients } from "./off-client.js"
import { estimateGrams, estimateNutrients } from "./llm-estimator.js"
import { logger } from "../utils/logger.js"

export function computeIngredientHash(recipe: MealieRecipe): string {
  const parts: string[] = []

  for (const ing of recipe.recipeIngredient) {
    const qty = ing.quantity ?? 0
    const unitName = ing.unit?.name ?? ""
    const foodName = ing.food?.name ?? ""
    parts.push(`${qty}|${unitName}|${foodName}`)
  }

  parts.sort()
  parts.push(`servings:${recipe.recipeServings ?? ""}`)
  parts.push(`yieldQuantity:${recipe.recipeYieldQuantity ?? ""}`)
  const hash = crypto.createHash("sha256").update(parts.join(",")).digest("hex")
  return hash
}

export function shouldEstimate(recipe: MealieRecipe): boolean {
  if (config.estimate.strategy === "all") return true
  const tagName = config.estimate.tag.toLowerCase()
  return (recipe.tags || []).some(t => t.slug === tagName || t.name.toLowerCase() === tagName)
}


function emptyNutrients(): NutrientSet {
  return {
    kcalPer100g: null,
    proteinPer100g: null,
    carbsPer100g: null,
    fatPer100g: null,
    saturatedFatPer100g: null,
    transFatPer100g: null,
    unsaturatedFatPer100g: null,
    fiberPer100g: null,
    sugarPer100g: null,
    sodiumPer100g: null,
    cholesterolPer100g: null,
  }
}

function addToTotal(total: NutrientSet, nutrients: NutrientSet, grams: number): NutrientSet {
  const factor = grams / 100
  const add = (a: number | null, b: number | null): number | null => {
    if (a === null && b === null) return null
    return (a ?? 0) + (b ?? 0) * factor
  }

  return {
    kcalPer100g: add(total.kcalPer100g, nutrients.kcalPer100g),
    proteinPer100g: add(total.proteinPer100g, nutrients.proteinPer100g),
    carbsPer100g: add(total.carbsPer100g, nutrients.carbsPer100g),
    fatPer100g: add(total.fatPer100g, nutrients.fatPer100g),
    saturatedFatPer100g: add(total.saturatedFatPer100g, nutrients.saturatedFatPer100g),
    transFatPer100g: add(total.transFatPer100g, nutrients.transFatPer100g),
    unsaturatedFatPer100g: add(total.unsaturatedFatPer100g, nutrients.unsaturatedFatPer100g),
    fiberPer100g: add(total.fiberPer100g, nutrients.fiberPer100g),
    sugarPer100g: add(total.sugarPer100g, nutrients.sugarPer100g),
    sodiumPer100g: add(total.sodiumPer100g, nutrients.sodiumPer100g),
    cholesterolPer100g: add(total.cholesterolPer100g, nutrients.cholesterolPer100g),
  }
}

function positiveOrNull(value: number | null | undefined): number | null {
  return value != null && Number.isFinite(value) && value > 0 ? value : null
}

function divideByServings(total: NutrientSet, servings: number): NutrientSet {
  const div = (v: number | null): number | null => (v !== null ? Math.round(v / servings) : null)
  return {
    kcalPer100g: div(total.kcalPer100g),
    proteinPer100g: div(total.proteinPer100g),
    carbsPer100g: div(total.carbsPer100g),
    fatPer100g: div(total.fatPer100g),
    saturatedFatPer100g: div(total.saturatedFatPer100g),
    transFatPer100g: div(total.transFatPer100g),
    unsaturatedFatPer100g: div(total.unsaturatedFatPer100g),
    fiberPer100g: div(total.fiberPer100g),
    sugarPer100g: div(total.sugarPer100g),
    sodiumPer100g: div(total.sodiumPer100g),
    cholesterolPer100g: div(total.cholesterolPer100g),
  }
}

interface IngredientOutcome {
  foodName: string
  grams: number | null
  nutrients: NutrientSet | null
  llmEstimated: boolean
}

async function evaluateIngredient(ing: MealieIngredient): Promise<IngredientOutcome | null> {
  const foodName = ing.food?.name
  const quantity = ing.quantity

  if (!foodName || quantity == null || quantity <= 0) {
    return null
  }

  let grams = convertToGrams(quantity, ing.unit)
  let llmEstimated = false

  if (grams === null) {
    const unitName = ing.unit?.name ?? "piece"
    const llmGrams = await estimateGrams(quantity, unitName, foodName)
    if (llmGrams !== null) {
      grams = llmGrams
      llmEstimated = true
    }
  }

  if (grams === null) {
    return { foodName, grams: null, nutrients: null, llmEstimated: false }
  }

  const resolved = await resolveNutrients(foodName, ing.unit?.name)
  if (resolved === null) {
    return { foodName, grams, nutrients: null, llmEstimated: false }
  }

  return { foodName, grams, nutrients: resolved.nutrients, llmEstimated: llmEstimated || resolved.llmEstimated }
}

interface ResolvedNutrients {
  nutrients: NutrientSet
  llmEstimated: boolean
}

async function fromOpenFoodFacts(foodName: string, unitName?: string): Promise<ResolvedNutrients | null> {
  const result = await lookupNutrients(foodName, unitName)
  if (!result.matched || result.nutrients === null) return null
  return { nutrients: result.nutrients, llmEstimated: false }
}

async function fromLlm(foodName: string): Promise<ResolvedNutrients | null> {
  const nutrients = await estimateNutrients(foodName)
  if (nutrients === null) return null
  return { nutrients, llmEstimated: true }
}

async function resolveNutrients(foodName: string, unitName?: string): Promise<ResolvedNutrients | null> {
  if (config.estimate.nutrientSource === "llm") {
    return (await fromLlm(foodName)) ?? (await fromOpenFoodFacts(foodName, unitName))
  }
  return (await fromOpenFoodFacts(foodName, unitName)) ?? (await fromLlm(foodName))
}

export async function estimateRecipe(recipe: MealieRecipe): Promise<EstimateResult> {
  const matchedIngredients: IngredientMatch[] = []
  const unmatchedNames: string[] = []
  let totalNutrients = emptyNutrients()

  const outcomes = await Promise.all(recipe.recipeIngredient.map((ing) => evaluateIngredient(ing)))

  for (const outcome of outcomes) {
    if (outcome === null) continue

    if (outcome.grams === null || outcome.nutrients === null) {
      unmatchedNames.push(outcome.foodName)
      matchedIngredients.push({ name: outcome.foodName, grams: outcome.grams, matched: false, nutrients: null })
      continue
    }

    totalNutrients = addToTotal(totalNutrients, outcome.nutrients, outcome.grams)
    matchedIngredients.push({
      name: outcome.foodName,
      grams: outcome.grams,
      matched: true,
      nutrients: outcome.nutrients,
      llmEstimated: outcome.llmEstimated,
    })
  }

  const servings = positiveOrNull(recipe.recipeServings) ?? positiveOrNull(recipe.recipeYieldQuantity) ?? 1
  const perServingNutrients = divideByServings(totalNutrients, servings)

  const result: EstimateResult = {
    slug: recipe.slug,
    servings,
    totalNutrients,
    perServingNutrients,
    matchedCount: matchedIngredients.filter((i) => i.matched).length,
    unmatchedCount: unmatchedNames.length,
    unmatchedIngredients: unmatchedNames,
    matchedIngredients,
  }

  logger.info(
    {
      slug: recipe.slug,
      servings,
      totalKcal: totalNutrients.kcalPer100g,
      kcalPerServing: perServingNutrients.kcalPer100g,
      matched: result.matchedCount,
      unmatched: result.unmatchedCount,
    },
    "Estimated nutrition for recipe",
  )

  return result
}

export function hasManualCalories(recipe: MealieRecipe): boolean {
  const hasHash = recipe.extras?.calorie_estimator_hash != null
  const hasStoredNutrition =
    recipe.nutrition?.calories != null && recipe.nutrition.calories.trim().length > 0

  return !hasHash && hasStoredNutrition
}

export function buildManualAckPatch(recipe: MealieRecipe, hash: string): NutritionPatch {
  return {
    extras: {
      ...recipe.extras,
      calorie_estimator_hash: hash,
      calorie_estimator_unmatched: JSON.stringify([]),
      calorie_estimator_note: "Manual — preserved existing calorie entry",
    },
  }
}

function n(v: number | null): string {
  return v != null ? v.toString() : ""
}

export function buildNutritionPatch(
  result: EstimateResult,
  hash: string,
): NutritionPatch {
  const llmIngredients = result.matchedIngredients
    .filter((i) => i.llmEstimated)
    .map((i) => i.name)

  const extras: Record<string, string> = {
    calorie_estimator_hash: hash,
    calorie_estimator_unmatched: JSON.stringify(result.unmatchedIngredients),
  }

  if (llmIngredients.length > 0) {
    extras.calorie_estimator_llm_ingredients = JSON.stringify(llmIngredients)
  }

  const p = result.perServingNutrients
  const totalKcal = result.totalNutrients.kcalPer100g
  if (totalKcal !== null && totalKcal > 0) {
    extras.calorie_estimator_total_kcal = totalKcal.toString()
  }

  if (result.servings !== null) {
    extras.calorie_estimator_yield = result.servings.toString()
  }

  const nutrition: Partial<MealieNutrition> = {}
  const add = (key: keyof MealieNutrition, val: string) => {
    if (val !== "") nutrition[key] = val
  }

  add("calories", n(p.kcalPer100g))
  add("proteinContent", n(p.proteinPer100g))
  add("carbohydrateContent", n(p.carbsPer100g))
  add("fatContent", n(p.fatPer100g))
  add("saturatedFatContent", n(p.saturatedFatPer100g))
  add("transFatContent", n(p.transFatPer100g))
  add("unsaturatedFatContent", n(p.unsaturatedFatPer100g))
  add("fiberContent", n(p.fiberPer100g))
  add("sugarContent", n(p.sugarPer100g))
  add("sodiumContent", n(p.sodiumPer100g))
  add("cholesterolContent", n(p.cholesterolPer100g))

  return { nutrition, extras }
}
