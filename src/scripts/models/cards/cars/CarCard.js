import { CardDataCollector } from "../../../display/standardDoc/cardDataCollector.js";
import { DataConversor } from "../../constants/enums.js";
import { GasolineNitro } from "../strategies/nitroStrategies/gasolineNitro.js";
import { BaseCarCard } from "./BaseCarCard.js";

export class CarCard extends BaseCarCard {
    static #nextId = 1;

    constructor(category, name, description, health, capacity, attBuff, nitro, longDescription, image, nitroBuff) {
        super(category, name, description, health, capacity, attBuff, longDescription, image);

        this.nitro = nitro;
        // Un array con dos posiciones: la resistencia a los ataques y el aumento de ataque
        this.nitroBuff = nitroBuff;
    }

    // Esta funcion es para duplicar las cartas sin modificar la original
    clone() {
        return new CarCard(
            this.category,
            this.name,
            this.description,
            this.health,
            this.capacity,
            this.attBuff,
            [...this.nitro],
            this.longDescription,
            this.image,
            [...this.nitroBuff]
        );
    }

    static convertCarJSON(carData) {
        return new CarCard(
            DataConversor.stringToEnum("category", carData.category),
            carData.name,
            carData.description,
            carData.health,
            carData.capacity,
            carData.attBuff,
            carData.nitro,
            carData.longDescription,
            carData.image,
            carData.nitroBuff
        );
    }

    static async loadCarObjectFromJSON(category, index) {
        const carData = await CarCard.loadCarDataFromJSON(category, index);
        return CarCard.convertCarJSON(carData);
    }

    toJSON() {
        return { ...super.toJSON(), "nitro": this.nitro, "nitroBuff": this.nitroBuff };
    }

    // Crea un objeto de GasolineNitro para que CarSquare lo use para todo el comportamiento del nitro de gasolina
    createNitroBehaviour() {
        return new GasolineNitro(this.nitro[0], this.nitro[1]);
    }

    getSpecificInfo() {
        return CardDataCollector.normalCarCollector(this);
    }
}