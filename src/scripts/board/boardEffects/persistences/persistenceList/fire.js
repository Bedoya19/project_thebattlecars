/*
    El efecto de fuego
    Parte de la serie de las persistencias anteriormente dichas
*/

import { Persistence } from "../persistence.js";

export class Fire extends Persistence {
    #intensity;
    #duration;
    #damage;

    constructor(intensity, duration, damage) {
        super();
        this.#intensity = intensity;
        this.#duration = duration;
        this.#damage = damage;
    }
}
