/**
 * Bäckerprozent & Teig-Mathematik
 *
 * Kernidee: Mehl = 100 %. Alle anderen Zutaten als Prozent vom Gesamtmehl.
 *
 * Wichtig: Anstellgut (category 'starter') ist KEIN reines Mehl und KEIN reines Wasser.
 * Es muss anhand seiner Hydration in Mehl- und Wasseranteil zerlegt werden.
 *
 * Beispiel: 200 g ASG mit 100 % Hydration (TA 200) =
 *   100 g Mehlanteil + 100 g Wasseranteil
 */

import type { Ingredient, Recipe } from './types';

export interface StarterContribution {
	flour: number;
	water: number;
}

export function starterToFlourWater(
	starterAmount: number,
	starterHydration: number
): StarterContribution {
	if (starterAmount <= 0) return { flour: 0, water: 0 };
	const h = Math.max(0, starterHydration);
	const flour = starterAmount / (1 + h / 100);
	const water = starterAmount - flour;
	return { flour, water };
}

export function totalFlour(ingredients: Ingredient[]): number {
	let sum = 0;
	for (const ing of ingredients) {
		if (ing.category === 'flour') {
			sum += ing.amount;
		} else if (ing.category === 'starter') {
			sum += starterToFlourWater(ing.amount, ing.starterHydration ?? 100).flour;
		}
	}
	return sum;
}

export function totalWater(ingredients: Ingredient[]): number {
	let sum = 0;
	for (const ing of ingredients) {
		if (ing.category === 'water') {
			sum += ing.amount;
		} else if (ing.category === 'starter') {
			sum += starterToFlourWater(ing.amount, ing.starterHydration ?? 100).water;
		}
	}
	return sum;
}

export function hydration(ingredients: Ingredient[]): number {
	const flour = totalFlour(ingredients);
	if (flour === 0) return 0;
	return (totalWater(ingredients) / flour) * 100;
}

export function teigausbeute(ingredients: Ingredient[]): number {
	const flour = totalFlour(ingredients);
	if (flour === 0) return 0;
	return ((flour + totalWater(ingredients)) / flour) * 100;
}

export function toBakerPercent(amount: number, totalFlourAmount: number): number {
	if (totalFlourAmount === 0) return 0;
	return (amount / totalFlourAmount) * 100;
}

export function doughWeight(ingredients: Ingredient[]): number {
	return ingredients.reduce((sum, ing) => sum + ing.amount, 0);
}

export function scaleRecipe(recipe: Recipe, targetFlour: number): Recipe {
	const currentFlour = totalFlour(recipe.ingredients);
	if (currentFlour === 0 || targetFlour <= 0) return recipe;
	const factor = targetFlour / currentFlour;

	return {
		...recipe,
		baseFlour: targetFlour,
		ingredients: recipe.ingredients.map((ing) => ({
			...ing,
			amount: roundTo(ing.amount * factor, 1)
		})),
		updatedAt: Date.now()
	};
}

export function scaleRecipeToDoughWeight(recipe: Recipe, targetDough: number): Recipe {
	const currentDough = doughWeight(recipe.ingredients);
	if (currentDough === 0 || targetDough <= 0) return recipe;
	const factor = targetDough / currentDough;
	return scaleRecipe(recipe, totalFlour(recipe.ingredients) * factor);
}

// ─── Auffrisch-Rechner ────────────────────────────────────────────────────

export interface FeedingPlan {
	starter: number;
	flour: number;
	water: number;
}

export function calcFeeding(
	targetAmount: number,
	ratio: [number, number, number] = [1, 5, 5],
	hydrationPercent?: number
): FeedingPlan {
	const [s, f, w] = ratio;

	if (hydrationPercent !== undefined) {
		const totalParts = s + f + (f * hydrationPercent) / 100;
		const unit = targetAmount / totalParts;
		return {
			starter: roundTo(s * unit, 1),
			flour: roundTo(f * unit, 1),
			water: roundTo(((f * hydrationPercent) / 100) * unit, 1)
		};
	}

	const totalParts = s + f + w;
	const unit = targetAmount / totalParts;
	return {
		starter: roundTo(s * unit, 1),
		flour: roundTo(f * unit, 1),
		water: roundTo(w * unit, 1)
	};
}

// ─── Formatierung ─────────────────────────────────────────────────────────

export function formatGrams(g: number): string {
	if (!Number.isFinite(g)) return '–';
	if (Math.abs(g) >= 1000) {
		return `${roundTo(g / 1000, 2)} kg`;
	}
	return `${roundTo(g, 1)} g`;
}

export function formatPercent(p: number, digits = 1): string {
	if (!Number.isFinite(p)) return '–';
	return `${roundTo(p, digits)} %`;
}

function roundTo(value: number, digits: number): number {
	const f = 10 ** digits;
	return Math.round(value * f) / f;
}
