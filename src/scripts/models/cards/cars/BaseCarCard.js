// Base para las cartas de carro
// Van a haber distintos tipos de carros, y esta carta sera la fundacion de todas

import { Card } from "../Card.js";
import { TypeCard, DataConversor } from "../../constants/enums.js";
import { LoadCardsJSON } from "../loadCardsJSON.js";

export class BaseCarCard extends Card {
    constructor(category, name, description, health, capacity, attBuff, longDescription, image) {
        super(category, TypeCard.CAR, name, description, longDescription, image);

        this.health = health;
        this.capacity = capacity;
        this.attBuff = attBuff;
    }

    // Lee los datos crudos de un carro del JSON. No depende del tipo de carro
    static async loadCarDataFromJSON(category, index) {
        const data = await LoadCardsJSON.loadCarsFromJSON();
        const car = data?.[category]?.[index];

        if (!car) throw new Error(`No existe carro en categoria ${category} con index ${index} en la base de datos`);
        return car;
    }

    // Datos comunes a todos los carros. Cada subclase agrega los suyos con super.toJSON()
    toJSON() {
        return {
            "id": `car-${this.name}`,
            "category": DataConversor.enumToString(this.category),
            "type": "car",
            "name": this.name,
            "description": this.description,
            "longDescription": this.longDescription,
            "health": this.health,
            "capacity": this.capacity,
            "attBuff": this.attBuff,
            "image": this.image
        };
    }

    // JSON.stringify llama solo a toJSON(), y usa el de la subclase
    convertCarCardToJSON() {
        return JSON.stringify(this);
    }

    // Carga una carta del JSON
    static async loadCarObjectFromJSON(category, index) {
        const carData = await this.loadCarDataFromJSON(category, index);
        return this.convertCarJSON(carData);
    }

    get repose() { 
        // Devuelve el posible reposo
        return 0;
    }

    get entryActions() {
        return null;
    }

    // Tecnicamente 0, pero es para la ventana de acciones
    get amountForActionWindow() {
        return 0;
    }

    get needsToRemoveAllowedActions() {
        return false;
    }
}