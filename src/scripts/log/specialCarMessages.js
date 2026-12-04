/*
    Creador de mensajes para mensajes especiales de los carros
*/

import { DisplayCardInformation } from "../display/displayCardInformation.js";

export class SpecialCarMessages {
    // Mensaje especial que pueden mandar los carros con multiples acciones.
    static getAditionalMessage(carSquareInst) {
        //const config = carSquareInst.actionWindowConfig;
        if (carSquareInst.actionWindowConfig !== null) {
            return `${carSquareInst.card.actionWindowConfig.message}`;
        }
    }
}