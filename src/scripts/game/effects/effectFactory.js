/*
    El que se encarga de producir los efectos respectivos
    Sera una factory mucho mas pequeña que el resto de opciones, pero siento que es la mejor manera de hacerlo y no poner un monton de cosas raras en Attack
*/

import { EffectProcessor } from "./effectProcessor.js";

export function makeEffect(weaponSquareInst, charge) {
    const effect = EffectProcessor.getEffect(weaponSquareInst, charge);
    console.log(effect);

    
}