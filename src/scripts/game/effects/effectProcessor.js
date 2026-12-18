/*
    Como el ultimo paso gigante para poder dar paridad con el juego fisico, toca agregar los tipos de los ataques, o como se llamaran, los efectos de ataque
    En el futuro existe el gran chance de que vengan mas, entonces toca hacer el codigo lo mas modular y con el menor acoplamiento posible

    Los actuales efectos que se agregaran seran:
    - Explosion: Causa una explosion que causa daño a carro(s) vecino(s)
    - Fuego: El carro atacado recibe daño extra por algunos turnos
*/

import { effectsRegistry } from "./effectsRegistry.js";

export class EffectProcessor {
    // De la casilla de arma, saca el efecto del arma con la carga respectiva
    // si no tiene effecto, simplemente no hace nada y ya esta
    static getEffect(weaponCardInst, charge, carSquareInst, baseDamage) {
        const effect = weaponCardInst.card.effects?.[weaponCardInst.level]?.[charge - 1];
        if (!effect) return null;

        // El efecto + el carro que sera afectado
        return (effect, carSquareInst, baseDamage);
    }
}