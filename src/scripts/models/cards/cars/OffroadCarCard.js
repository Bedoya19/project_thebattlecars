import { CardDataCollector } from "../../../display/standardDoc/cardDataCollector.js";
import { DataConversor } from "../../constants/enums.js";
import { GasolineNitro } from "../strategies/nitroStrategies/gasolineNitro.js";
import { CarCard } from "./CarCard.js";

export class OffroadCarCard extends CarCard {
    #repose;

    constructor(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff, repose) {
        super(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff);
        // Turnos que queda sin poder atacar despues de atacar
        this.#repose = repose;
    }

    clone() {
        return new OffroadCarCard(
            this.category, this.name, this.description, this.health, this.capacity, this.attBuff,
            [...this.nitro], this.longDescription, this.image, [...this.nitroBuff], this.#repose
        );
    }

    static convertCarJSON(carData) {
        return new OffroadCarCard(
            DataConversor.stringToEnum("category", carData.category),
            carData.name, carData.description, carData.health, carData.capacity, carData.attBuff,
            carData.nitro, carData.longDescription, carData.image, carData.nitroBuff, carData.repose
        );
    }

    toJSON() {
        return { ...super.toJSON(), "class": "offroad", "repose": this.#repose };
    }

    getSpecificInfo() {
        return CardDataCollector.offroadCarCollector(this);
    }

    createNitroBehaviour() {
        // El comportamiento de nitro es identico al de gasolina (por ahora...)
        return new GasolineNitro(this.nitro[0], this.nitro[1], this.nitroBuff[0], this.nitroBuff[1]);
    }

    get carClass() { return "offroad"; }

    // Metodos getters para Todoterreno
    get carRepose() {
        return this.#repose;
    }

    get actionWindowConfig() {
        return {
            actions: ["putWeaponCard", "attack"],
            amount: 2,
            removeUsed: true,
            message: "¡Y espera! ¡Este todoterreno le puedes poner YA una carta de arma y atacar con esa arma!"
        };
    }
}