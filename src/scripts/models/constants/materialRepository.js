/*
    Alternativa moderna a la lista de materiales
*/

import { DataConversor } from "./enums.js";

const MATERIALS_REPOSITORY = {
    "category 1": [
        { "name": "cardboard", "rarity": 1 },
        { "name": "rubberband", "rarity": 2 },
        { "name": "rubberkit", "rarity": 2 },
        { "name": "glue", "rarity": 2 },
        { "name": "foamsheet", "rarity": 2 },
        { "name": "gunpowder", "rarity": 3 },
        { "name": "vegetable_oil", "rarity": 3 }
    ]
}

export function getAllMaterialsFromCategory(category) {
    return MATERIALS_REPOSITORY[DataConversor.enumToString(category)].map(item => item.name);
}
