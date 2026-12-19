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
            return `${DisplayCardInformation.convertPlayerString(carAttackerInst.player)} ataca a "${carAttackedInst.name}" usando su "${carAttackerInst.name}" y el arma "${weaponSquareInst.name}" teniendo un ${charge}/6 de carga. El ataque es de ${attack}: (${previousCarHealth} > ${afterCarHealth})`;
        }
        // Si el ataque no logra ser mayor a 0
        return `${DisplayCardInformation.convertPlayerString(carAttackerInst.player)} intento atacar a "${carAttackedInst.name}" usando su "${carAttackerInst.name}" y el arma "${weaponSquareInst.name}" teniendo un ${charge}/6 de carga. ¡Pero el ataque no le dio! ${carAttackedInst.name} queda intacto`;
    }

    // Genera lo que le pasa al carro al ser destruido
    static carDestroyedMessage(carAttackedElement, charge, attack, carAttackedInst) {
        return [
            `${carAttackedInst.name} fue atacado por un ataque de carga ${charge}, que cause un daño de ${attack}. ¡Suficiente para destruirlo!\n`,
            `${this.showCurrentCarsMessage(carAttackedInst.player)}`
        ];
    }

    // Genera una nota del carro que sufrio un ataque por una explosion
    static splashExplosionMessage(carSquareInst, attackInfo) {
        if (attackInfo.attack === 0 ) {
            return `¡Explosion! ${carSquareInst.name} estuvo en el area de impacto, pero por suerte no sufrio daños, queda intacto.`;
        }
        if (attackInfo.isCarDestroyed) {
            return [
                `¡Explosion! ${carSquareInst.name} estuvo en la area de explosion y termino por destruirlo`,
                `${this.showCurrentCarsMessage(carSquareInst.player)}`
            ];
        }
        return `¡Explosion! ${carSquareInst.name} le alcanza la explosion y sufre un daño de ${attackInfo.attack}: (${attackInfo.beforeCarHealth} > ${attackInfo.afterCarHealth})`;
    }

    // Tal vez este metodo vaya a otro lugar
    static showCurrentCarsMessage(player) {
        return `Le quedan  ${StateGame.geCarsFromPlayer(player)} carros al ${DisplayCardInformation.convertPlayerString(player)}`;
    }
}
