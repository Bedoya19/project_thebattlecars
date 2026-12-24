/*
    El efecto de fuego
    Parte de la serie de las persistencias anteriormente dichas
*/

import { Attack } from "../../../../battle/attack.js";
import { GameNotesDisplay } from "../../../../display/gameNotesDisplay.js";
import { Persistence } from "../persistence.js";

export class FirePersistence extends Persistence {
    #intensity;
    #duration;
    #damage;

    constructor(intensity, duration, damage) {
        super("fire");
        console.log("fuego creado:", intensity, duration, damage);
        this.#intensity = intensity;
        this.#duration = duration;
        this.#damage = damage;
    }

    executePersistence(carSquare) {
        let attackInfo;
        if (this.#intensity === "red") {
            // Ataca el carro de manera normal
            attackInfo = Attack.executeAttackWithResistance(carSquare, this.#damage);
        } else {
            // Ataca el carro Y se salta cualquier resistencia de nitro que se tenga
            attackInfo = Attack.executeAttack(carSquare, this.#damage);
        }

        // Reduce la duracion, con un fuego azul, con Infinity da la misma cosa
        this.#duration--;
        if (this.#duration <= 0) {
            this.expirePersistence();
        }

        GameNotesDisplay.addAttackFromFire(carSquare, attackInfo, this.#intensity, this.#duration)

        return this.isExpired;
    }

    // Metodo que actualiza el fuego si llega a ser atacado con un ataque de fuego
    // Basicamente, lo que pasa si llega el carro a ser atacado con un ataque de fuego mientras esta en llamas, es que el efecto se "fusiona" en sus mejores propiedades.
    // Lo que se quiere decir es si un carro esta atacado con un ataque de fuego rojo con daño 3 y duracion 2, y recibe un ataque de fuego amarillo de daño 2 y duracion 4, el fuego se vuelve amarillo y aumenta su duracion a 4 (no se suma), pero el daño seguira siendo 3.
    merge(newFirePersistence) {
        // Un constante sobre los fuegos
        // En general los fuegos tienen que ir a un enum serio, vamos a eso
        const fire_intensities = ["red", "yellow", "blue"];

        if (fire_intensities.indexOf(this.#intensity) < fire_intensities.indexOf(newFirePersistence.#intensity)) {
            this.#intensity = newFirePersistence.#intensity;
        }
        if (this.#damage < newFirePersistence.#damage) {
            this.#damage = newFirePersistence.#damage;
        }
        if (this.#duration < newFirePersistence.#duration) {
            this.#duration = newFirePersistence.#duration;
        }
    }
}
