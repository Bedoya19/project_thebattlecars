// El script en donde tendra el ciclo del juego principal.
// Ahora los objetivos son los siguientes:
// * Que se cambie de un jugador a otro
// * Que limite la cantidad de acciones con respecto al poder de cada jugador
// * El ciclo del juego. Es decir, que siga indefinidamente el cambio de turnos

import { DisplayCardsInDeck } from "../display/deckDisplay.js";
import { GameInformationDisplay } from "../display/gameInformationDisplay.js";
import { GameNotesDisplay } from "../display/gameNotesDisplay.js";
import { StateGame } from "./stateGame.js";
import { PlayerActions } from "../players/playerActions.js";
import { GameValuesDisplay } from "../display/gameValuesDisplay.js";
import { Player1 } from "../players/player1.js";
import { DisplayCardInformation } from "../display/displayCardInformation.js";
import { Nitro } from "../battle/nitro.js";
import { chargeToNextRound, startNextTurn } from "./chargeConfig/chargeMethodFactory.js";
import { LoadConfig } from "./loadConfig.js";
import { reduceReposeFromAllCars } from "../board/boardData/boardManager.js";
import { ActionWindowDisplay } from "../display/ActionWindowDisplay.js";
import { PersistenceManager } from "../board/boardEffects/persistences/persistenceManager.js";

// Como lo ha sido siempre en este proyecto, se va a crear una clase
// En general ha sido asi en todo el proyecto para facilitar la importacion y exportacion de funciones hacia
// otros documentos JS.
export class MainGame {
    // Cambia de jugadores
    static changePlayers() {
        // Cambia el data del deck para que sea del otro jugador
        //const currentPlayer = StateGame.getCurrentPlayer();
        //const newPlayer = (currentPlayer === "player1") ? "player2" : "player1";
        //document.getElementById("deck").dataset.player = newPlayer;
        StateGame.switchPlayer();

        // Reinicia el deck en su totalidad
        // Toca conseguir primero los ementos del documento necesario para
        // el cambio del deck
        // (no se si se puede hacer despues una funcion...? Aunque toca ver)
        const deckIcon = document.getElementById("deck-icon-current");
        const deckCards = document.getElementById("deck-cards");
        const cardInformation = document.getElementById("card-selected-information");
        const newPlayer = StateGame.getCurrentPlayer();
        DisplayCardsInDeck.changeSpecificDeck(deckCards, deckIcon, cardInformation, newPlayer, "cars");
    }

    // Sigue para la siguiente ronda o turno
    static async goToNextRound() {
        // Anterior jugador, esto es para el nitro (un cambio de balanceo)
        const oldPlayer = StateGame.getCurrentPlayer();
        Nitro.reduceNitroFromCarsFromPlayer(oldPlayer);
        // Reduce el reposo de todos los carros
        reduceReposeFromAllCars(oldPlayer);
        // Cambia de jugadores
        this.changePlayers();
        // Va a la siguiente ronda
        const stateRound = StateGame.nextRound();

        ActionWindowDisplay.sync();

        // Actualiza solo la ronda o el turno dependiendo de lo que devuelve stateRound
        if (stateRound[0] === 1) {
            GameInformationDisplay.updateCurrentRound();
        } else {
            await PlayerActions.giveNitroAndPowerToPlayers();
            GameNotesDisplay.restartAllTurnNotes();
            GameInformationDisplay.updateCurrentRoundAndTurn();
            await GameNotesDisplay.createCurrentTurnNotes();
            if (StateGame.getTurn() === LoadConfig.loadMaxTurns()) {
                GameNotesDisplay.addLastTurn(
                    (StateGame.getCarsPlayers1() === StateGame.getCarsPlayers2())
                );
            }
            if (StateGame.getTurn() > LoadConfig.loadMaxTurns()) {
                this.endGameFromMaxTurn();
                //console.log("Terminar partida...");
            }
            startNextTurn();
        }
        // Genera inmediatamente una carga para el jugador, y actualiza los datos
        const newPlayer = StateGame.getCurrentPlayer();

        // Por ahora, se va a poner la persistencia aqui
        PersistenceManager.executePersistences(newPlayer);
        //PlayerActions.generateChargeForPlayer(newPlayer);
        chargeToNextRound(newPlayer);
        GameValuesDisplay.updateAllValues(
            newPlayer
        );
        DisplayCardInformation.deselectCardInformation(document.getElementById("card-selected-information"));
        // Le quita duracion a los carros con nitro del jugador
        //Nitro.reduceNitroFromCarsFromPlayer(newPlayer);
    }

    // Hace los calculos con el poder con cada accion
    // Devuelve true despues de restar poder. false si ya esta en 0
    static calculatePowerForAction(player) {
        return PlayerActions.spendPower(player);
    }

    static endGameFromMaxTurn() {
        let ganador;
        if (StateGame.getCarsPlayers1() > StateGame.getCarsPlayers2()) {
            ganador = "Jugador 1";
        } else if (StateGame.getCarsPlayers1() < StateGame.getCarsPlayers2()) {
            ganador = "Jugador 2";
        } else if (StateGame.getCarsPlayers1() === StateGame.getCarsPlayers2()) {
            ganador = "tie";
        }
        StateGame.endGame(ganador)
    }
}
