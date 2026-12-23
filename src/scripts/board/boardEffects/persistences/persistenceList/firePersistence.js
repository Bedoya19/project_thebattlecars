/*
    El efecto de fuego
    Parte de la serie de las persistencias anteriormente dichas
*/

import { Attack } from "../../../../battle/attack.js";
import { Persistence } from "../persistence.js";

export class FirePersistence extends Persistence {
    #intensity;
    #duration;
    #damage;

    constructor(intensity, duration, damage) {
        super("fire");
        this.#intensity = intensity;
        this.#duration = duration;
        this.#damage = damage;
    }

    executePersistence(carSquare) {
        if (this.#intensity === "red") {
            // Ataca el carro de manera normal
            Attack.executeAttackWithResistance(carSquare, this.#damage);
        } else {
            // Ataca el carro Y se salta cualquier resistencia de nitro que se tenga
            Attack.executeAttack(carSquare, this.#damage);
        }

        // Reduce la duracion, con un fuego azul, con Infinity da la misma cosa
        this.#duration--;
        if (this.#duration <= 0) {
            this.expirePersistence();
        }
        return this.isExpired;
    }
}
