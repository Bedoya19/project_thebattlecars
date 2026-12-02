/*
    Estrategia para el nitro de las motos.
    Un comportamiento bastante similar al normal, pero esta vez no hace nada pasar de turno.
*/

import { NitroBehaviour } from "../nitroBehaviour.js";

export class MotorcycleNitro extends NitroBehaviour {
    #nitroQuantity;
    #nitroResistance;
    #nitroAttack;
    #currentNitro;

    constructor(nitroQuantity, nitroResistance, nitroAttack) {
        super();
        this.#nitroQuantity = nitroQuantity;
        this.#nitroResistance = nitroResistance;
        this.#nitroAttack = nitroAttack;
        this.#currentNitro = false;
    }

    // Los metodos necesarios para que funcione la estrategia. 
    // Esto solo es tocado por las clases de casillas. No afecta para nada attack.js y nitro.js.
    get isManual() { return true; }

    get cost() { return this.#nitroQuantity; }

    // Devuelve true ? Ni idea que hacer con esto
    get remainingTurns() { return true }

    activate() {
        this.#currentNitro = true;
    }

    onTurnPassed() {
        console.log("El nitro de esta moto va para largo!");
    }

    isActive() {
        return this.#currentNitro
    }

    // No se tampoco que devolver aqui
    get duration() { return this.isActive() ? Infinity : 0; }

    // Resistencia y ataque
    get resistance() { return this.isActive() ? this.#nitroResistance : 0; }
    get attack() { return this.isActive() ? this.#nitroAttack : 0; }
}