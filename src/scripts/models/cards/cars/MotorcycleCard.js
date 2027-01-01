import { CardDataCollector } from "../../../display/standardDoc/cardDataCollector.js";
import { DataConversor } from "../../constants/enums.js";
import { MotorcycleNitro } from "../strategies/nitroStrategies/motorcycleNitro.js";
import { BaseCarCard } from "./BaseCarCard.js";

export class MotorcycleCard extends BaseCarCard {
    constructor(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff) {
        super(category, name, description, health, capacity, attBuff, longDescription, image);
        // Solo la capacidad: el nitro de la moto dura hasta que sea destruida
        this.nitro = nitro;
        this.nitroBuff = nitroBuff;
    }

    clone() {
        return new MotorcycleCard(
            this.category, this.name, this.description, this.health, this.capacity, this.attBuff,
            this.nitro, this.longDescription, this.image, [...this.nitroBuff]
        );
    }

    static convertCarJSON(carData) {
        return new MotorcycleCard(
            DataConversor.stringToEnum("category", carData.category),
            carData.name, carData.description, carData.health, carData.capacity, carData.attBuff,
            carData.nitro, carData.longDescription, carData.image, carData.nitroBuff
        );
    }

    toJSON() {
        return { ...super.toJSON(), "class": "motorcycle", "nitro": this.nitro, "nitroBuff": this.nitroBuff };
    }

    createNitroBehaviour() {
        return new MotorcycleNitro(this.nitro, this.nitroBuff[0], this.nitroBuff[1]);
    }

    getSpecificInfo() {
        return CardDataCollector.motorcycleCollector(this);
    }

    get carClass() { return "motorcycle"; }
}