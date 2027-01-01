/*
    El que se encarga de manejar las persistencias en las casillas de carros.
    Ejecuta las persistencias, y elimina las que ya estan caducadas
*/

import { getCarSquaresFromBoard } from "../../boardData/boardManager.js";

export class PersistenceManager {
    // Metodo que ejecuta todas las persistencias en una casilla de carros
    // Bastante sencillo...
    static executePersistencesInCarSquare(carSquare) {
        for (const p of carSquare.persistences) p.executePersistence(carSquare);
    }

    // Elimina todas las persistencias que ya estan expiradas
    static removeExpiredPersistences(carSquare) {
        const currentPersistences = carSquare.persistences.filter(
            (persistence) => {
                return !persistence.isExpired;
            })
        carSquare.setPersistences(currentPersistences);
    }

    // Recoge todas las casillas de carros, y hace todas estas cosas anteriores en cada una
    static executePersistences(player) {
        console.log("Persistencias de " + player);
        const carSquares = getCarSquaresFromBoard(player);
        for (const carSquare of carSquares) {
            console.log(carSquare);
            // Ejecuta las persistencias, y elimina las que ya caducaron
            this.executePersistencesInCarSquare(carSquare);
            this.removeExpiredPersistences(carSquare);
            // NOTA PARA DESPUES: Sera que agrego un "removeExpiredPersistences" antes de ejecutarlos, si por alguna u otra razon, una persistencia quedo caducada antes de pasar este metodo ?
            // No es una prioridad, pero para pensar si es necesario
        }
    }

    // Retorna una persistencia en especifico
    // Se basa en el nombre de la persistencia
    static getSpecificPersistence(carSquare, persistenceName) {
        for (const persistence of carSquare.persistences) {
            if (persistence.persistenceName === persistenceName) {
                return persistence;
            }
        }
    }

    // Agrega una persistencia a una casilla
    // Metodo sencillo, pero creo que es lo mejor para los poderes
    static addPersistenceToCarSquare(carSquare, persistence) {
        carSquare.addPersistence(persistence);
    }
}
