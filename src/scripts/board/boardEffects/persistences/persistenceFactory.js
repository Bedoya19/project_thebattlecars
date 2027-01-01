/*
    Fabrica de persistencias
    Estos metodos los usan los respectivos elementos que agregaran persistencias
    Los objetos tendran que estar en la lista de las casillas
*/

import { FirePersistence } from "./persistenceList/firePersistence.js";

export class PersistenceFactory {
    // Crea un efecto de persistencia de fuego, este lo usara la clase de efectos de fuego
    // Se asume que se mando el fuego
    static createFirePersistence(properties) {
        return new FirePersistence(
            properties.intensity,
            properties.duration,
            properties.damage
        );
    }
}
