// La clase de carro electrico
import { BaseCarCard } from "./BaseCarCard.js";
import { DataConversor } from "../../constants/enums.js";
import { CardDataCollector } from "../../../display/standardDoc/cardDataCollector.js";
import { ElectricBoost } from "../strategies/nitroStrategies/electricBoost.js";

export class ElectricCarCard extends BaseCarCard {
    constructor(category, name, description, health, capacity, attBuff, electricBoost, longDescription, image, electricBoostBuff) {
        super(category, name, description, health, capacity, attBuff, longDescription, image);

        // [turnos para que se active, turnos que dura activo]
        this.electricBoost = electricBoost;
        // [resistencia, aumento de ataque] mientras el impulso esta activo
        this.electricBoostBuff = electricBoostBuff;
    }

    clone() {
        return new ElectricCarCard(
            this.category, this.name, this.description, this.health, this.capacity, this.attBuff,
            [...this.electricBoost], this.longDescription, this.image, [...this.electricBoostBuff]
        );
    }

    static convertCarJSON(carData) {
        return new ElectricCarCard(
            DataConversor.stringToEnum("category", carData.category),
            carData.name, carData.description, carData.health, carData.capacity, carData.attBuff,
            carData.electricBoost, carData.longDescription, carData.image, carData.electricBoostBuff
        );
    }

    toJSON() {
        return {
            ...super.toJSON(),
            "class": "electric",
            "electricBoost": this.electricBoost,
            "electricBoostBuff": this.electricBoostBuff
        };
    }

    // Crea un objeto de ElectricBoost para que CarSquare se encargue del resto
    createNitroBehaviour() {
        return new ElectricBoost(this.electricBoost[0], this.electricBoost[1], this.electricBoostBuff[0], this.electricBoostBuff[1]);
    }

    getSpecificInfo() {
        return CardDataCollector.electricCarCollector(this);
    }

    get carClass() { return "electric"; }
}