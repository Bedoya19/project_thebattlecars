// Clase sencilla que basicamente hace el mismo trabajo que attackMessages, pero esta vez para todo lo que tiene que ver con nitro

import { DisplayCardInformation } from "../display/displayCardInformation.js";

export class NitroMessages {
    static nitroActivated(player, carSquare, carSquareInst) {
        console.log(carSquareInst);
        return `${DisplayCardInformation.convertPlayerString(player)} activó el nitro de "${carSquareInst.name}"! Ahora tiene +${carSquareInst.nitroAttack} de ataque y reduce ${carSquareInst.nitroResistance} de daño que reciba en cualquier ataque. Mucho ojo!`;
    }

    static electricBoostActivated(player, carSquareInst) {
        return `Aviso! El electrico ${carSquareInst.name} de ${DisplayCardInformation.convertPlayerString(player)} se cargo y se acaba de potenciar! Ahora tiene +${carSquareInst.nitroAttack} de ataque y reduce ${carSquareInst.nitroResistance} de daño que reciba en cualquier ataque. ¡Cuidado!`
    }

    static motorcycleNitroActivated(player, carSquareInst) {
        return `${DisplayCardInformation.convertPlayerString(player)} activó el nitro de "${carSquareInst.name}"! Ahora tiene +${carSquareInst.nitroAttack} de ataque y reduce ${carSquareInst.nitroResistance} de daño que reciba en cualquier ataque. ...¡este nitro solo se acabara cuando esta moto caiga!`;
    }
}
