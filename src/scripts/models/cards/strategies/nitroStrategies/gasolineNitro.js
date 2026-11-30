/*
    Estrategia del nitro para los carros de nitro
    Basicamente el comportamiento actual del juego, pero ahora parte de las estadisticas del nitro estan manejados en una clase de strategy
    para asi poder poner el resto de tipos de carros.
*/

import { NitroBehaviour } from "../nitroBehaviour.js";

export class GasolineNitro extends NitroBehaviour {
    #nitroQuantity;
    #nitroDuration;
    #currentNitro;
    
    constructor(nitroQuantity, nitroDuration) {
        super();
        this.#nitroQuantity = nitroQuantity;
        this.#nitroDuration = nitroDuration;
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
}