/*
Data de las cartas del jugador 1
*/

import { CarCard } from "../models/cards/cars/CarCard.js";
import { ElectricCarCard } from "../models/cards/cars/ElectricCarCard.js";
import { MotorcycleCard } from "../models/cards/cars/MotorcycleCard.js";
import { WeaponCard } from "../models/cards/WeaponCard.js";
import { MaterialCard } from "../models/cards/MaterialCard.js";
import { Player } from "./Player.js";

// Carros
const carCard1 = await CarCard.loadCarObjectFromJSON("category1", 0);
const carCard2 = await ElectricCarCard.loadCarObjectFromJSON("category1", 1);
const carCard3 = await MotorcycleCard.loadCarObjectFromJSON("category1", 2);

// Armas
const cardboardrocketlauncher = await WeaponCard.loadWeaponObjectFromJSON("category1", 0);
const cardboxlauncher = await WeaponCard.loadWeaponObjectFromJSON("category1", 1);
const slingshot = await WeaponCard.loadWeaponObjectFromJSON("category1", 2);
const cardboardflamethrower = await WeaponCard.loadWeaponObjectFromJSON("category1", 9);

// Materiales
// - Carton
const cardboard1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 0);
const cardboard3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 1);
const cardboard5  = await MaterialCard.loadMaterialObjectFromJSON("category1", 2);
const cardboardinf = await MaterialCard.loadMaterialObjectFromJSON("category1", 4);

// - Caucho
const rubberband1 = await MaterialCard.loadMaterialObjectFromJSON("category1", 5);
const rubberband3 = await MaterialCard.loadMaterialObjectFromJSON("category1", 6);

// - Kit de goma
const rubberkit1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 10);
const rubberkit3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 11);
const rubberkit5  = await MaterialCard.loadMaterialObjectFromJSON("category1", 12);

// - Pegante
const glue1       = await MaterialCard.loadMaterialObjectFromJSON("category1", 15);
const glue3       = await MaterialCard.loadMaterialObjectFromJSON("category1", 16);

// - Fomi
const foamsheet1  = await MaterialCard.loadMaterialObjectFromJSON("category1", 20);
const foamsheet3  = await MaterialCard.loadMaterialObjectFromJSON("category1", 21);

// - Aceite
const oil1        = await MaterialCard.loadMaterialObjectFromJSON("category1", 30);

// - Fullkits
const FK = { x1: 35, x3: 36, x5: 37, x10: 38, xinf: 39 };
const fk1   = await MaterialCard.loadMaterialObjectFromJSON("category1", FK.x1);
const fk3   = await MaterialCard.loadMaterialObjectFromJSON("category1", FK.x3);
const fk5   = await MaterialCard.loadMaterialObjectFromJSON("category1", FK.x5);
const fk10  = await MaterialCard.loadMaterialObjectFromJSON("category1", FK.x10);
const fkInf = await MaterialCard.loadMaterialObjectFromJSON("category1", FK.xinf);

// Repite las cartas una n cantidad de veces
const times = (card, n) => Array.from({ length: n }, () => card);

// The 60-card material deck per the decklist
const materialDeckP1 = [
  ...times(cardboard1, 10),
  ...times(cardboard3, 7),
  ...times(cardboard5, 5),
  ...times(rubberband1, 5),
  ...times(rubberband3, 4),
  ...times(rubberkit1, 5),
  ...times(rubberkit3, 4),
  ...times(rubberkit5, 1),
  ...times(glue1, 5),
  ...times(glue3, 4),
  ...times(foamsheet1, 5),
  ...times(foamsheet3, 4),
  ...times(oil1, 1),
];
/*
const materialDeckP1 = [
    ...times(cardboard1, 30),
    ...times(cardboardinf, 30)
    ] */

export const decksP1 = {
  "cars": [carCard1, carCard1, carCard1, carCard2, carCard3],
  "weapons": [cardboardrocketlauncher, cardboxlauncher, slingshot, cardboardflamethrower],
  "weapons_pile": [
    ...times(cardboardrocketlauncher, 15),
    ...times(cardboxlauncher, 10),
    ...times(slingshot, 10),
  ],
  "weapons_storage": [
    ...times(cardboardrocketlauncher, 15),
    ...times(cardboxlauncher, 10),
    ...times(slingshot, 10),
  ],
  "materials": [],
  "materials_pile": [...materialDeckP1],
  "materials_storage": [...materialDeckP1],
};
