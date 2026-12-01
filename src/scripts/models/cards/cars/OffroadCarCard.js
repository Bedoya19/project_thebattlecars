import { CardDataCollector } from "../../../display/standardDoc/cardDataCollector.js";
import { DataConversor } from "../../constants/enums.js";
import { CarCard } from "./CarCard.js";

export class OffroadCarCard extends CarCard {
    constructor(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff, repose) {
        super(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff);
        // Turnos que queda sin poder atacar despues de atacar
        this.repose = repose;
    }

    clone() {
        return new OffroadCarCard(
            this.category, this.name, this.description, this.health, this.capacity, this.attBuff,
            [...this.nitro], this.longDescription, this.image, [...this.nitroBuff], this.repose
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
        return { ...super.toJSON(), "class": "offroad", "repose": this.repose };
    }

    getSpecificInfo() {
        return CardDataCollector.offroadCarCollector(this);
    }
}