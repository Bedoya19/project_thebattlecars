/*
    Funcion que ya ejecuta todo lo que tiene que ver con el efecto
    Esta (diria yo) es la que deberia de llamar attack() para evitar hacer el metodo mas pesado de lo que ya es
*/

import { makeEffect } from "./effectFactory.js";

export function causeEffect(weaponSquareInst, charge, baseDamage, carSquareInst) {
    const effectClass = makeEffect(weaponSquareInst, charge);

    if (effectClass === null) return null;

    effectClass.executeEffect(carSquareInst, baseDamage);
}