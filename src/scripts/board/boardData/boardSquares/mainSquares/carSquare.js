/*
    Clase de las casillas de carros
    Almacena la carta de carro, junto con valores extra como vida y nitro
*/

import { BoardSquare } from "../boardSquare.js";
import { MainBoardSquare } from "./mainBoardSquare.js";

export class CarSquare extends MainBoardSquare {
    #health;
    #maxHealth;
    #capacity;
    #maxCapacity;
    #currentNitro;
    #nitro;
    #repose;
    #persistence;

    // Toca poner por aqui Object.freeze() para evitar errores
    constructor(card, player, zone) {
        super(card, player, zone);
        this.#health = card.health;
        this.#maxHealth = card.health;
        this.#capacity = card.capacity;
        this.#maxCapacity = card.capacity;
        this.#currentNitro = 0;
        this.#nitro = card.createNitroBehaviour();
        this.#repose = 0;
        this.#persistence = [];
    }

    // Los getters de los datos de las cartas de carros
    get health() { return this.#health };
    get maxHealth() { return this.#maxHealth };
    get currentNitro() { return this.#currentNitro };
    get capacity() { return this.#capacity };
    get maxCapacity() { return this.#maxCapacity };
    get attBuff() { return this.card.attBuff };


    // Consigue los valores de nitro (que no es necesario cambiarlas)
    //get nitroQuantity() { return this.card.nitro[0] };
    //get nitroDuration() { return this.card.nitro[1] };
    get nitroResistance() { return this.#nitro.resistance; };
    get nitroAttack() { return this.#nitro.attack; };
    get nitroCost() { return this.#nitro.cost; }
    get duration() { return this.#nitro.duration; }

    isNitroManual() { return this.#nitro.isManual; }

    get persistences() { return this.#persistence; }

    // Define las persistencias, probablemente sacadas de un filtro
    setPersistences(persistences) {
        this.#persistence = persistences;
    }

    //setCurrentNitro() { this.#currentNitro = this.nitroDuration + 1 };

    // --- Temas del manejo de la vida y la capacidad del carro ---
    takeDamage(damage) {
        this.#health -= damage;
    }
    isDestroyed() {
        return (this.#health <= 0) ? true : false;
    }

    isCarCapacityFull() {
        return (this.#capacity <= 0) ? true : false;
    }

    reduceCapacity() {
        this.#capacity--;
    }
    // Este metodo en particular es especifico cuando se quita una carta de arma
    // Tal vez sea necesario otro metodo cuando lleguen los poderes
    increaseCapacity() {
        if (this.#capacity < this.#maxCapacity) {
            this.#capacity++;
        }
    }

    // --- Temas del manejo del nitro ---
    activateNitro() {
        //this.setCurrentNitro();
        this.#nitro.activate();
        // No se si pongo mas cosas
    }

    // Restarle nitro (usado en el paso de ronda)
    reduceNitro() {
        /*
        if (this.#currentNitro > 0) {
            this.#currentNitro--;
        }
        if (this.#currentNitro === 0) {
            console.log("Nitro desactivado");
            // No se si agregar mas cosas....
        }*/
        this.#nitro.onTurnPassed();
    }

    isNitroActive() {
        //return Boolean(this.#currentNitro);
        return this.#nitro.isActive();
    }

    toJSON() {
        return { ...super.toJSON(), health: this.#health, maxHealth: this.#maxHealth, maxCapacity: this.#maxCapacity };
    }

    // Funciones de reposo (para el todoterreno)
    startRepose() {
        this.#repose = (this.card.carRepose > 0) ? (this.card.carRepose + 1) : 0;
    }

    isInRepose() {
        return this.#repose > 0;
    }

    reduceRepose() {
        if (this.#repose > 0) {
            this.#repose--;
        }
    }

    // Agrega una persistencia, bastante simple
    addPersistence(persistence) {
        this.#persistence.push(persistence);
    }
}
