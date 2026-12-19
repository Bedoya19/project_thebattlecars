/*
    El efecto explosivo
    Se considero seriamente crear subclases de explosion pequeña y explosion grande, y puede ser un refractor importante,
    pero que la prioridad es la modularidad del paquete de los efectos, no necesariamente los efectos individuales, habran ciertas ilegalidades de polimorfismo para garantizar funcionamiento
*/

import { Attack } from "../../../battle/attack.js";
import { getCarSquareInst, getCarSquaresFromBoard, getNeighborsOfCarSquare, getZonesLength } from "../../../board/boardData/boardManager.js";
import { GameNotesDisplay } from "../../../display/gameNotesDisplay.js";
import { GeneralEffect } from "./generalEffect.js";

export class ExplosiveEffect extends GeneralEffect {
    constructor(properties) {
        super();
        this.size = properties.size,
        this.priority = properties.priority,
        this.splash = properties.splash
    }

    // Ejecuta el efecto de explosion
    executeEffect(carSquareInst, baseDamage) {
        const zone = carSquareInst.zone

        const neighborSquares = getNeighborsOfCarSquare(carSquareInst.player, zone);

        if (neighborSquares[0] === null && neighborSquares[1] === null) {
            // No tiene vecinos, nos vamos todosa a la casa
            return;
        }

        const damage = this.calculateDamage(baseDamage);

        // A esto es lo que me refiero.
        // La forma ideal/profesional hubiera sido separar esta clase en 2, con una base del calculo del splash.
        // El tema es que no vale la pena. Es muy probable que solo existan estas 2, y si mucho una adicional que sera mucho mas
        // sencillo de implementar que estas dos ya que atacaria todos los carros.
        if (this.size === "small") {
            this.smallExplosion(damage, neighborSquares);
        }
        else if (this.size === "big") {
            this.bigExplosion(damage, neighborSquares);
        }
    }

    smallExplosion(damage, neighborSquares) {
        const preferred = this.priority === "left" ? neighborSquares[0] : neighborSquares[1];
        const fallback  = this.priority === "left" ? neighborSquares[1] : neighborSquares[0];

        const neighborCar = preferred ?? fallback;

        const attackInfo = Attack.executeAttackWithResistance(neighborCar, damage);
        GameNotesDisplay.addAttackFromExplosion(neighborCar, attackInfo);
    }

    bigExplosion(damage, neighborSquares) {
        neighborSquares
            .filter((square) => square !== null)
            .forEach((square) => {
                const attackInfo = Attack.executeAttackWithResistance(square, damage);
                GameNotesDisplay.addAttackFromExplosion(square, attackInfo);
            });
    }

    calculateDamage(baseDamage) {
        return Math.ceil(baseDamage * this.splash);
    }
}