/*
Data de las cartas del jugador 2
*/

import { CarCard } from "../models/cards/cars/CarCard.js";
import { OffroadCarCard } from "../models/cards/cars/OffroadCarCard.js";
import { WeaponCard } from "../models/cards/WeaponCard.js";
import { MaterialCard } from "../models/cards/MaterialCard.js";
import { Player } from "./Player.js";

// Carros
const carCard1 = await CarCard.loadCarObjectFromJSON("category1", 0);
const carCard4 = await OffroadCarCard.loadCarObjectFromJSON("category1", 3);

// Armas
const weaponCard1 = await WeaponCard.loadWeaponObjectFromJSON("category1", 0);
const weaponCard2 = await WeaponCard.loadWeaponObjectFromJSON("category1", 1);
const weaponCard3 = await WeaponCard.loadWeaponObjectFromJSON("category1", 2);
const weaponCard4 = await WeaponCard.loadWeaponObjectFromJSON("category1", 10);

// Materiales
// - Carton
const cardboard1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 0);
const cardboard3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 1);
const cardboard5  = await MaterialCard.loadMaterialObjectFromJSON("category1", 2);

// - Caucho
const rubberband1 = await MaterialCard.loadMaterialObjectFromJSON("category1", 5);
const rubberband3 = await MaterialCard.loadMaterialObjectFromJSON("category1", 6);

// - Kit de goma
const rubberkit1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 10);
const rubberkit3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 11);

// - Pegante
const glue1       = await MaterialCard.loadMaterialObjectFromJSON("category1", 15);
const glue3       = await MaterialCard.loadMaterialObjectFromJSON("category1", 16);
const glue5       = await MaterialCard.loadMaterialObjectFromJSON("category1", 17);

// - Fomi
const foamsheet1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 20);
const foamsheet3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 21);

// - Polvora
const gunpowder1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 25);

const times = (card, n) => Array.from({ length: n }, () => card);

const materialDeckP2 = [
  ...times(cardboard1, 10),
  ...times(cardboard3, 7),
  ...times(cardboard5, 5),
  ...times(rubberband1, 5),
  ...times(rubberband3, 4),
  ...times(rubberkit1, 5),
  ...times(rubberkit3, 4),
  ...times(glue1, 5),
  ...times(glue3, 4),
  ...times(glue5, 1),
  ...times(foamsheet1, 5),
  ...times(foamsheet3, 4),
  ...times(gunpowder1, 1),
];

export const decksP2 = {
  "cars": [carCard1, carCard1, carCard1, carCard4, carCard4],
  "weapons": [weaponCard1, weaponCard2, weaponCard3, weaponCard4],
  "weapons_pile": [
    ...times(weaponCard1, 15),
    ...times(weaponCard2, 10),
    ...times(weaponCard3, 10),
  ],
  "weapons_storage": [
    ...times(weaponCard1, 15),
    ...times(weaponCard2, 10),
    ...times(weaponCard3, 10),
  ],
  "materials": [],
  "materials_pile": [...materialDeckP2],
  "materials_storage": [...materialDeckP2],
};
