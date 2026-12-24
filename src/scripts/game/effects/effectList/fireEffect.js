/*
    Efecto de fuego
    Lo que hace es que basicamente le inyecta una persistencia de fuego a la casilla de carro
*/

import { PersistenceFactory } from "../../../board/boardEffects/persistences/persistenceFactory.js";
import { PersistenceManager } from "../../../board/boardEffects/persistences/persistenceManager.js";
import { GeneralEffect } from "./generalEffect.js";

export class FireEffect extends GeneralEffect {
    constructor(properties) {
        super();
        this.intensity = properties.intensity;
        this.damage = properties.damage;
        this.duration = properties.duration;
    }

    executeEffect(carSquareInst) {
        // Crea un objeto con sus propiedades y crea una persistencia de fuego
        // (No me atrevo a mandar esto a las clases de persistencias)
        const properties = {
            intensity: this.intensity,
            damage: this.damage,
            duration: this.intensity !== "blue" ? this.intensity : Infinity
        };
        const firePersistence = PersistenceFactory.createFirePersistence(properties);

        this.applyFire(carSquareInst, firePersistence);
    }

    // Aplica la propiedad de fuego
    // Por ahora funciona como intermediaro, pero no quiero ponerle "logica de negocio" a las clases de persistencia, si es que agregaba esto a PersistenceManager.
    applyFire(carSquareInst, firePersistence) {

        const currentFire = PersistenceManager.getSpecificPersistence(carSquareInst, "fire");

        if (currentFire) {
            // Si hay fuego, hace merge con el fuego actual (logica en la misma clase de fire)
            // Una nota estara alli
            currentFire.merge(firePersistence);
        } else {
            // Sino, inyecta la persistencia
            PersistenceManager.addPersistenceToCarSquare(carSquareInst, firePersistence);
        }
    }
}
