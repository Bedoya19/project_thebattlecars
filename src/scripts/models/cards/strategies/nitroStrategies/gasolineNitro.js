/*
    Estrategia del nitro para los carros de nitro
    Basicamente el comportamiento actual del juego, pero ahora parte de las estadisticas del nitro estan manejados en una clase de strategy
    para asi poder poner el resto de tipos de carros.
*/

import { NitroBehaviour } from "../nitroBehaviour.js";

export class GasolineNitro extends NitroBehaviour {
    #nitroQuantity;
    #nitroDuration;
    #nitroResistance;
    #nitroAttack;
    #currentNitro;
    
    constructor(nitroQuantity, nitroDuration, nitroResistance, nitroAttack) {
        super();
        this.#nitroQuantity = nitroQuantity;
        this.#nitroDuration = nitroDuration;
        this.#nitroResistance = nitroResistance;
        this.#nitroAttack = nitroAttack;
    }

    // Los metodos necesarios para que funcione la estrategia. 
    // Esto solo es tocado por las clases de casillas. No afecta para nada attack.js y nitro.js.
    get isManual() { return true; }

    get cost() { return this.#nitroQuantity; }

    get remainingTurns() { return this.#currentNitro; }

    activate() {
        this.#currentNitro = this.#nitroDuration + 1;
    }

    onTurnPassed() {
        if (this.#currentNitro > 0) {
            this.#currentNitro--;
        }
    }

    isActive() {
        return this.#currentNitro > 0;
    }

    duration() { return this.#currentNitro; }

    // Resistencia y ataque
    get resistance() { return this.isActive() ? this.#nitroResistance : 0; }
    get attack() { return this.isActive() ? this.#nitroAttack : 0; }

}