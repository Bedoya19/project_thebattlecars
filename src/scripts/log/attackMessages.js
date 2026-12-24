// Script para la generacion de mensajes de ataque
// No solo para tenerlos en un ambiente mas estandar y ser reutilizado en otros lugares. Quien sabe para que mas lo podria usar.
import { DisplayCardInformation } from "../display/displayCardInformation.js"
import { StateGame } from "../game/stateGame.js";

export class AttackMessages {
    // Genera un mensaje corto sobre que X carro ataco a Y carro
    static carAttacks(carAttackerSquare, carAttackedSquare, weaponSquare, charge, attack, previousCarHealth, afterCarHealth, carAttackedInst, carAttackerInst, weaponSquareInst) {
        console.log(carAttackedInst);
        console.log(carAttackerInst);
        console.log(weaponSquareInst);
        if (attack !== 0) {
            return `${DisplayCardInformation.convertPlayerString(carAttackerInst.player)} ataca a "${carAttackedInst.name}" usando su "${carAttackerInst.name}" y el arma "${weaponSquareInst.name}" teniendo un ${charge}/6 de carga. El ataque es de ${attack}: ${this.showAtackProgress({ beforeCarHealth: previousCarHealth, afterCarHealth })}`;
        }
        // Si el ataque no logra ser mayor a 0
        return `${DisplayCardInformation.convertPlayerString(carAttackerInst.player)} intento atacar a "${carAttackedInst.name}" usando su "${carAttackerInst.name}" y el arma "${weaponSquareInst.name}" teniendo un ${charge}/6 de carga. ¡Pero el ataque no le dio! ${carAttackedInst.name} queda intacto`;
    }

    // Genera lo que le pasa al carro al ser destruido
    static carDestroyedMessage(carAttackedElement, charge, attack, carAttackedInst) {
        return `${carAttackedInst.name} fue atacado por un ataque de carga ${charge}, que cause un daño de ${attack}. ¡Suficiente para destruirlo!\n ${this.showCurrentCarsMessage(carAttackedElement.player)}`
    }

    // Genera una nota del carro que sufrio un ataque por una explosion
    static splashExplosionMessage(carSquareInst, attackInfo) {
        if (attackInfo.attack === 0 ) {
            return `¡Explosion! ${carSquareInst.name} estuvo en el area de impacto, ¡pero tuvo la suerte que no sufrio ningun daños! Queda intacto pero con el parabrisas encendido`;
        }
        if (attackInfo.isCarDestroyed) {
            return [
                `¡Explosion! ${carSquareInst.name} estuvo en la area de explosion y se lo llevo por encima, termino por destruirlo. ${this.showCurrentCarsMessage(carSquareInst.player)}`;
            ];
        }
        return `¡Explosion! ${carSquareInst.name} le alcanza la explosion y sufre un daño de ${attackInfo.attack}: ${this.showAtackProgress(attackInfo)}`;
    }

    static fireAttackMessage(carSquareInst, attackInfo, intensity, duration) {
        console.log(duration);
        if (attackInfo.isCarDestroyed) {
            return `¡Fuego! ${carSquareInst.name} esta en llamas, o mas bien lo estaba, el fuego lo llevo a solo cenizas. No dio el aire acondicionado... ${this.showCurrentCarsMessage(carSquareInst.player)}`;
        }
        if (attackInfo.attack === 0) {
            return `¡Fuego! ${carSquareInst.name} esta ahora en llamas, ¡pero tiene la fortuna de no sufrir ningun daño! El carro queda intacto. ${this.fireDurationText(duration)}`;
        }
        if (intensity === "blue" && carSquareInst.isNitroActive()) {
            return `¡Fuego! ${carSquareInst.name} esta ahora en llamas, y recibio daño antes de empezar el turno. El fuego esta tan extremo que ignora la resistencia de nitro Y no se apagara hasta que el carro quede destruido. ¡DE VERDAD que se tiene que hacer algo antes de que sea demasiado tarde! ${this.showAtackProgress(attackInfo)}`;
        }
        if (intensity === "blue") {
            return `¡Fuego! ${carSquareInst.name} esta ahora en llamas, y recibio daño antes de empezar el turno. El fuego esta tan intenso que no se apagara hasta que este carro quede destruido, se deberia de hacer algo antes de que sea demasiado tarde. ${this.showAtackProgress(attackInfo)}`;
        }
        if ((intensity === "yellow") && carSquareInst.isNitroActive()) {
            return `¡Fuego! ${carSquareInst.name} esta ahora en llamas, y recibio daño antes de empezar el turno. Su nitro pudo haberlo protegido un poco, pero el fuego esta tan intenso que da lo mismo la resistencia. ${this.fireDurationText(duration)} ${this.showAtackProgress(attackInfo)}`;
        }

        return `¡Fuego! ${carSquareInst.name} esta ahora en llamas, y recibio daño antes de empezar el turno. ${this.fireDurationText(duration)} ${this.showAtackProgress(attackInfo)}`;
    }

    static fireDurationText(duration) {
        if (duration !== 0) {
            return `Se recomienda tener el aire acondicionado por ${duration} ${duration === 1 ? "turno" : "turnos"} mas.`
        }
        return `Apaga el aire acondicionado que el fuego ya se apago.`
    }

    // Tal vez este metodo vaya a otro lugar
    static showCurrentCarsMessage(player) {
        return `Le quedan ${StateGame.geCarsFromPlayer(player)} carros al ${DisplayCardInformation.convertPlayerString(player)}`;
    }

    // Este otro tal vez lo mismo
    // (Asume que es el objeto de attackInfo)
    static showAtackProgress(attackInfo) {
        return `(${attackInfo.beforeCarHealth} > ${attackInfo.afterCarHealth})`
    }
}
