/*

    Data de las cartas del jugador 1

*/

import { CarCard } from "../models/cards/cars/CarCard.js";
import { ElectricCarCard } from "../models/cards/cars/ElectricCarCard.js";

import { WeaponCard } from "../models/cards/WeaponCard.js";
import { MaterialCard } from "../models/cards/MaterialCard.js";

import { DisplayCardsInDeck } from "../display/deckDisplay.js";

import { Player } from "./Player.js";
import { MotorcycleCard } from "../models/cards/cars/MotorcycleCard.js";

const carCard1 = await CarCard.loadCarObjectFromJSON("category1", 0);
const carCard2 = await ElectricCarCard.loadCarObjectFromJSON("category1", 1);
const carCard3 = await MotorcycleCard.loadCarObjectFromJSON("category1", 2);

const weaponCard1 = await WeaponCard.loadWeaponObjectFromJSON("category1", 0);
const weaponCard2 = await WeaponCard.loadWeaponObjectFromJSON("category1", 1);
const weaponCard3 = await WeaponCard.loadWeaponObjectFromJSON("category1", 2);

const weaponCard4 = await WeaponCard.loadWeaponObjectFromJSON("category1", 7);

const materialCard1 = await MaterialCard.loadMaterialObjectFromJSON("category1", 0);
const materialCard2 = await MaterialCard.loadMaterialObjectFromJSON("category1", 5);
const materialCard3 = await MaterialCard.loadMaterialObjectFromJSON("category1", 10);
const materialCard4 = await MaterialCard.loadMaterialObjectFromJSON("category1", 15);
const materialCard5 = await MaterialCard.loadMaterialObjectFromJSON("category1", 20);
//const materialCard6 = await MaterialCard.loadMaterialObjectFromJSON("category1", 25);
const materialCard7 = await MaterialCard.loadMaterialObjectFromJSON("category1", 30);

const materialCard1_3 = await MaterialCard.loadMaterialObjectFromJSON("category1", 1);

export const decksP1 = {
    "cars": [carCard1, carCard1, carCard1, carCard2, carCard3],
    "weapons": [weaponCard1, weaponCard2, weaponCard3, weaponCard4],
    "weapons_pile": [
        weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1,
        weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1,
        weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2,
        weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3
    ],
    "weapons_storage": [
        weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1,
        weaponCard1, weaponCard1, weaponCard1, weaponCard1, weaponCard1,
        weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2, weaponCard2,
        weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3, weaponCard3
    ],
    "materials": [],
    "materials_pile": [
        materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3, materialCard1_3,
        materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2,
        materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3,
        materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4,
        materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5,
        materialCard7
    ],
    "materials_storage": [
        materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1, materialCard1,
        materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2, materialCard2,
        materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3, materialCard3,
        materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4, materialCard4,
        materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5, materialCard5,
        materialCard7
    ]
};
