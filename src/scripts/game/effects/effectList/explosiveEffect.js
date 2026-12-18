/*
    El efecto explosivo
    Se considero seriamente crear subclases de explosion pequeña y explosion grande, y puede ser un refractor importante,
    pero que la prioridad es la modularidad del paquete de los efectos, no necesariamente los efectos individuales, habran ciertas ilegalidades de polimorfismo para garantizar funcionamiento
*/

import { getCarSquareInst, getCarSquaresFromBoard, getNeighborsOfCarSquare, getZonesLength } from "../../../board/boardData/boardManager.js";
import { GeneralEffect } from "./generalEffect.js";

export class ExplosiveEffect extends GeneralEffect {
    constructor(properties) {
        super();
        this.size = properties.size,
        this.priority = properties.priority,
        this.splash = properties.splash
    }

    executeEffect(carSquareInst, baseDamage) {
        console.log("Si llega hasta este punto, estamos por buen camino")
        console.log(this);
        console.log(carSquareInst);
        console.log(baseDamage);
        if (this.size === "small") {
            this.smallExplosion(carSquareInst, baseDamage);
        }
    }

    smallExplosion(carSquareInst, baseDamage) {
        const zone = carSquareInst.zone
        console.log(carSquareInst.zone);

        const zonesLength = getZonesLength(carSquareInst.player);
        console.log(zonesLength);

        const neightborSquares = getNeighborsOfCarSquare(carSquareInst.player, zone);
        console.log(neightborSquares);

    }
}