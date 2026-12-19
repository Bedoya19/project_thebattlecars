/*
    El que se encarga de producir los efectos respectivos
    Sera una factory mucho mas pequeña que el resto de opciones, pero siento que es la mejor manera de hacerlo y no poner un monton de cosas raras en Attack
*/

import { EffectProcessor } from "./effectProcessor.js";
import { effectsRegistry } from "./effectsRegistry.js";

export function makeEffect(weaponSquareInst, charge) {
    const effectData = EffectProcessor.getEffect(weaponSquareInst, charge);
    if (effectData === null) return null;
    const effectClass = effectsRegistry[effectData.effect];

    return new effectClass(effectData.properties);

}