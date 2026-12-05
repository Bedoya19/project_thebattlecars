/*
    Clase pequeña que se encarga de abrir algunos menus de forma automatica si lo permiten las ventanas de acciones
*/

import { ActionWindow } from "../game/actionWindow.js";
import { StateGame } from "../game/stateGame.js";
import { DisplayCardsInDeck } from "./deckDisplay.js";

export class ActionWindowDisplay {
    // Sincroniza el tablero
    static sync() {
        const deck = document.getElementById("deck-cards");
        if (ActionWindow.includesAction("putWeaponCard")) {
            deck.classList.add("deck-highlight");
        } else {
            deck.classList.remove("deck-highlight");
        }
    }

    static onWindowOpened() {
        // Pienso seriamente llevar todos estos getElementById para su propio metodo porque esto fue una mamera de sacar que necesitaba changeSpecificDeck
        const divDeck = document.getElementById("deck-cards");
        const deckIcon = document.getElementById("deck-icon-current");
        const cardInformation = document.getElementById("card-selected-information");
        if (ActionWindow.includesAction("putWeaponCard")) {
            DisplayCardsInDeck.changeSpecificDeck(divDeck, deckIcon, cardInformation, StateGame.getCurrentPlayer(), "weapons");
        }
        ActionWindowDisplay.sync();
    }
}