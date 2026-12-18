/*
    El efecto explosivo
    Se considero seriamente crear subclases de explosion pequeña y explosion grande, y puede ser un refractor importante,
    pero que la prioridad es la modularidad del paquete de los efectos, no necesariamente los efectos individuales, habran ciertas ilegalidades de polimorfismo para garantizar funcionamiento
*/

import { GeneralEffect } from "./generalEffect.js";

export class ExplosiveEffect extends GeneralEffect {
    constructor(size, priority, radius, baseDamage, carSquareInst) {
        this.size = size,
        this.priority = priority,
        this.radius = radius,
        this.baseDamage = baseDamage,
        this.carSquareInst = carSquareInst
    }

    executeEffect() {
        if (this.size === "small") {
            this.smallExplosion();
        }
    }

    smallExplosion() {
        this.carSquareInst.zone;
    }
}