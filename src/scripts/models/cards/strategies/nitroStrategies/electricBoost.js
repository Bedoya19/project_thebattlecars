/*
    Estrategia del nitro para los carros electricos
    Comportamiento de los carros electricos, totalmente automatico, el jugador no tiene que tocar esto
*/

import { NitroBehaviour } from "../nitroBehaviour.js";

export class ElectricBoost extends NitroBehaviour {
    #boostTime;
    #boostDuration;
    #charging;
    #currentBoost;
    #boostResistance;
    #boostAttack
    
    constructor(boostTime, boostDuration, boostResistance, boostAttack) {
        super();
        this.#boostTime = boostTime;
        this.#boostDuration = boostDuration;
        this.#charging = boostTime;
        this.#boostResistance = boostResistance;
        this.#boostAttack = boostAttack
        this.#currentBoost = 0;
    }

    // Los getters 
    get isManual() { return false; }

    get cost() { return 0; }

    get remainingTurns() { return this.#currentBoost; }

    activate() {
        this.#charging = 0;
        this.#currentBoost = this.#boostDuration + 1;
    }

    onTurnPassed() {
        // El control automatico del nitro.
        if (this.isActive()) {
            this.#currentBoost--;

            // Lo reinicia si ya se descarga
            if (this.#currentBoost <= 0) {
                this.#charging = this.#boostTime;
                return;
            }
        } else {
            this.#charging--;
        }

        if (this.#charging < 0) {
            this.activate();
        }
    }

    isActive() {
        return this.#currentBoost > 0;
    }

    // Resistencia y ataque
    get resistance() { return this.isActive() ? this.#boostResistance : 0; }
    get attack() { return this.isActive() ? this.#boostAttack : 0; }
}

