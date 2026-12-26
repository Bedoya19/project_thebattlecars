/*
Clase general sobre algunos controles/acciones en especifico del mazo que no necesariamente deben de estar incluidos en
PlayerActions.
*/

import { getAllMaterialsFromCategory } from "../models/constants/materialRepository.js";

export class DeckUtils {
    // Cuenta la cantidad de cartas en un mazo.
    static countCardsInDeck(deck) {
        const countCards = {}

        for (const card of deck) {
            if (card.name in countCards) {
                countCards[card.name] += 1;
            } else {
                countCards[card.name] = 1;
            }
        }
        return countCards
    }
    // Funcion del conteo de materiales
    // OJO! Que esto usa el deck de materiales
    // (Todavia no esta hecha para materiales infinitos, eso vendra despues)
    static countMaterialsInDeck(materialDeck) {
        const countCards = {};

        for (const card of materialDeck) {
            if (card.materialInQuestion === "fullkit") {
                const materials = getAllMaterialsFromCategory(card.category);
                for (const material of materials) {
                    //if (material in countCards) {
                    //    countCards[material] += (1 * card.quantity);
                    //} else {
                    //    countCards[material] = (1 * card.quantity);
                    //}
                    this.addMaterialsToCount(countCards, material, card.quantity);
                }
            } else {
                this.addMaterialsToCount(countCards, card.materialInQuestion, card.quantity);
            }
            // if (card.materialInQuestion in countCards) {
            //     countCards[card.materialInQuestion] += (1 * card.quantity);
            // } else {
            //     countCards[card.materialInQuestion] = (1 * card.quantity);
            // }

        }
        return countCards;
    }

    static showMaterialsInDeck(materialDeck) {
        const countCards = {};

        for (const card of materialDeck) {
            if (card.materialInQuestion === "fullkit") {
                const materials = getAllMaterialsFromCategory(card.category);
                for (const material of materials) {
                    this.addMaterialsToCountInfinity(countCards, material, card.quantity);
                }
            } else {
                this.addMaterialsToCountInfinity(countCards, card.materialInQuestion, card.quantity);
            }
        }
        return countCards;
    }

    static addMaterialsToCount(countCards, material, quantity) {
        if (material in countCards) {
            countCards[material] += (1 * quantity);
        } else {
            countCards[material] = (1 * quantity);
        }
    }

    static addMaterialsToCountInfinity(countCards, material, quantity) {
        const isInfinite = quantity === "Infinity" || quantity === Infinity;
        const amount = isInfinite ? 0 : Number(quantity);

        if (material in countCards) {
            if (isInfinite) {
                countCards[material].infinity += 1;
            } else {
                countCards[material].quantity += amount;
            }
        } else {
            countCards[material] = isInfinite
                ? { quantity: 0, infinity: 1 }
                : { quantity: amount, infinity: 0 };
        }
    }

    // Devuelve un array de las cartas de material ordenadas por cantidad
    static orderMaterialsByQuantity(materialDeck) {
        const highestToLowestCards = materialDeck.toSorted((card1, card2) =>  card2.quantity - card1.quantity);
        return highestToLowestCards;
    }

    static selectMaterialCardsToRemove(deck, material, needed) {
        const candidates = deck
        .map((card, index) => ({ card, index }))
        .filter(({ card }) => card.materialInQuestion === material)
        .sort((a, b) => b.card.quantity - a.card.quantity);

        const indicesToRemove = [];
        let accumulated = 0;

        for (const { card, index } of candidates) {
            if (accumulated >= needed) break;
            indicesToRemove.push(index);
            accumulated += card.quantity;
        }

        return indicesToRemove;
    }
}
