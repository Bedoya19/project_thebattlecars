/*
    El registro de los efectos para que puedan ser creados de formas eficientes
*/

import { ExplosiveEffect } from "./effectList/explosiveEffect.js";
import { FireEffect } from "./effectList/fireEffect.js";

export const effectsRegistry = {
    "fire": new FireEffect,
    "explosive": new ExplosiveEffect
}