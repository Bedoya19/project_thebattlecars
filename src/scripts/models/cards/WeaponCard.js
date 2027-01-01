import { Category } from "../constants/enums.js";
import { TypeCard } from "../constants/enums.js";
import { Card } from "./Card.js";
import { DataConversor } from "../constants/enums.js";
import { LoadCardsJSON } from "./loadCardsJSON.js";


export class WeaponCard extends Card {
    static #nextId = 1;

    constructor(category, name, description, attacks, energy, materials, longDescription, image, effects = null) {
        super(category, TypeCard.WEAPON, name, description, longDescription, image);
        // Toca revisar que la informacion este correcta
        this.attacks = attacks;
        this.energy = energy;
        // Esto tambien tiene que tener algun diseño en especifico.
        this.materials = materials;
        this.id = `weapon-${WeaponCard.#nextId++}`;
        this.effects = effects;
    }

    clone() {
        return new WeaponCard(
            this.category,
            this.name,
            this.description,
            structuredClone(this.attacks),
            this.energy,
            structuredClone(this.materials),
            this.longDescription,
            this.image,
            this.effects
        )
    }

    static async loadWeaponFromJSON(category, index) {
        const data = await LoadCardsJSON.loadWeaponsFromJSON();

        const weapon = data?.[category]?.[index];
        if (!weapon) throw new Error(`No existe arma en categoria ${category} con index ${index} en la base de datos`);
        return weapon;
    }
    // Carga un arma por nombre
    static async loadWeaponFromName(category, name) {
        const data = await LoadCardsJSON.loadWeaponsFromJSON();

        const weapon = data?.[category]?.find(card => card.name === name);
        if (!weapon) throw new Error(`No existe arma en categoria ${category} con nombre ${name} en la base de datos`);
        return weapon
    }

    static convertWeaponFromJSON(weaponData) {
        return new WeaponCard(
            DataConversor.stringToEnum("category", weaponData.category),
            weaponData.name,
            weaponData.description,
            weaponData.attacks,
            weaponData.energy,
            weaponData.materials,
            weaponData.longDescription,
            weaponData.image,
            weaponData.effects ?? null
        )
    }
    static async loadWeaponObjectFromJSON(category, index) {
        const weaponData = await WeaponCard.loadWeaponFromJSON(category, index);
        return WeaponCard.convertWeaponFromJSON(weaponData);
    }

    // Convertir un objeto de arma a un elemento JSON
    convertWeaponCardToJSON() {
        return JSON.stringify({
            "id": `weapon-${this.name}`,
            "category": DataConversor.enumToString(this.category),
            "type": "weapon",
            "name": this.name,
            "description": this.description,
            "longDescription": this.longDescription,
            "attacks": this.attacks,
            "energy": this.energy,
            "materials": this.materials,
            "image": this.image,
            "effects": this.effects
        })
    }
}
