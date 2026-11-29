// Base para las cartas de carro
//

export class BaseCarCard extends Card {
    constructor(category, name, description, health, capacity, attBuff, longDescription, image) {
        super(category, TypeCard.CAR, name, description, longDescription, image);

        this.health = health;
        this.capacity = capacity;
        this.attBuff = attBuff;
    }
}
