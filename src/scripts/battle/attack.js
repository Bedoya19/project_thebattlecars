/*
    Metodos del ataque de carro
    Se va a desarrollar la version funcional con la version que yo diseñe el juego desde un principio:
    La carga es avisada desde un principio
*/
import { PlayerActions } from "../players/playerActions.js";
import { StandarizedDocCreation } from "../display/standardDoc/standarizedDocCreation.js";
import { AttackValues } from "./attackValues.js";
import { BoardClick } from "../board/boardActions.js";
import { GameValuesDisplay } from "../display/gameValuesDisplay.js";
import { GameInformationDisplay } from "../display/gameInformationDisplay.js";
import { StateGame } from "../game/stateGame.js";
import { DisplayCardInformation } from "../display/displayCardInformation.js";
import { DisplayMessageBoxes } from "../display/displayMessageBoxes.js";
import { GameNotesDisplay } from "../display/gameNotesDisplay.js";
import { LoadConfig } from "../game/loadConfig.js";
import { consumeChargeWhenAttack, getChargeForUse } from "../game/chargeConfig/chargeMethodFactory.js";
import { getCarSquareDomFromInst, getCarSquareInst, getWeaponSquareInst, removeWeaponSquareFromBoard } from "../board/boardData/boardManager.js";
import { Nitro } from "./nitro.js";
import { ActionWindow } from "../game/actionWindow.js";
import { ActionWindowDisplay } from "../display/ActionWindowDisplay.js";

export class Attack {
    // Agrgega el boton de ataque a la informacion si es del jugador indicado
    static createAttackButton(player, zoneNumber, squareNumber, weaponSquare, weaponSquareInst) {
        const currentPlayer = StateGame.getCurrentPlayer();
        if (currentPlayer === player) {
            //return `<button id="attack-${zoneNumber}-${squareNumber}">Atacar</button>`
            const button = StandarizedDocCreation.customElementCreator(
                {
                    "element": "button",
                    "id": `attack-${zoneNumber}-${squareNumber}`,
                    "class": "attack-button weapon-button"
                }
            );
            button.innerText = "Atacar";
            const carSquare = getCarSquareInst(weaponSquareInst.player, weaponSquareInst.zone - 1);
            if (ActionWindow.isActionFree("attack", carSquare)) {
                button.classList.add("action-free", `action-${carSquare.card.carClass}`);
            }
            button.addEventListener("click", () => { this.prepareForAttack(weaponSquare, player, zoneNumber, squareNumber, weaponSquareInst) })
            return button;
        } else {
            // Devuelve un simple div vacio
            return document.createElement("div");
        }
    }

    static async attack(carSquare) {
        // Banderas si:
        // - El carro fue destruido
        // - El arma ya no tiene energia
        let carDestroyed = false;
        let weaponDischarged = false;

        // Jugador actual
        const currentPlayer = StateGame.getCurrentPlayer();

        // Carro atacante (movido para usarse antes)
        const weaponSquare = document.getElementById(`${currentPlayer}-zone${AttackValues.getZone()}-card-weapon-${AttackValues.getSquareNumber()}`);
        const attackingCarSquare = BoardClick.getCarSquareFromWeaponSquare(weaponSquare);

        // Instancia del arma usada
        // (Uso ParseInt porque ya se los trucos que JS me sacara si no lo hago)
        const weaponSquareInst = getWeaponSquareInst(currentPlayer, parseInt(AttackValues.getZone()) - 1, parseInt(AttackValues.getSquareNumber()) - 1)
        const attackingCarSquareInst = getCarSquareInst(weaponSquareInst.player, weaponSquareInst.zone - 1);

        // Revisa si el carro esta en reposo, sino, no hace nada
        if (attackingCarSquareInst.isInRepose()) return;

        // Lo mismo si la accion no esta permitida
        const action = "attack";
        if (!ActionWindow.isActionAllowed(action, attackingCarSquareInst)) return;

        // Gasta el poder del ataque. Si no hay, no se hace nada
        if (!PlayerActions.payForAction(currentPlayer, action, attackingCarSquareInst)) return;

        ActionWindow.removeActionsAllowed(action, attackingCarSquareInst);
        ActionWindow.reduceActions();
        ActionWindowDisplay.sync();
        // Jugador afectado (movido para usarse en otras funciones)
        const affectedPlayer = carSquare.id.slice(0, 7);

        // Objeto de la casilla de carro
        //if (!ActionWindow.isActionAllowed("putCarCard")) return;
        const carZone = Number(carSquare.id.slice(23)); // No se si poner en algun lado esto porque JAMAS me acuerdo como es eso en memoria
        const carSquareInst = getCarSquareInst(affectedPlayer, (carZone - 1));

        // Valores actuales de carga y ataque
        const attackValue = AttackValues.getSumOfAllAttackValues();
        // El valor que se resta por la resistencia de un posible nitro del carro que se le esta atacando
        //const resistanceFromAttack = carSquareInst.isNitroActive() ? parseInt(carSquareInst.nitroResistance) : 0;
        //console.log(`Nitro activado en defensa: ${parseInt(carSquareInst.nitroResistance) !== 0}
        //Resistencia: ${resistanceFromAttack}`); // Prueba rapida

        // Si por el aumento de ataque queda en negativo el ataque, simplemente lo cambia a 0.
        // Se pone una variable si vienen otros factores extra para evitar confundirme con ya compararlo en el ataque real
        //const attackPreliminaryValue = (attackValue + attackIncrease + attackNitroIncrease) - resistanceFromAttack;
        //const attackPreliminaryValue = (attackValue) - carSquareInst.nitroResistance;
        const attack = AttackValues.getAttackAfterNitroResistance(carSquareInst, attackValue);
        console.log(attack);
        const chargeValue = AttackValues.getCharge();

        // Le baja la vida al carro que se le dio el ataque
        const currentCarHealth = carSquareInst.health;
        //carSquare.dataset.health -= attack;
        //carSquareInst.takeDamage(attack);
        // Inicia reposo y cierra la ventana de acciones (temporal este ultimo)
        attackingCarSquareInst.startRepose();
        //ActionWindow.closeActionWindow();
        //const afterAttackCarHealth = carSquareInst.health;
        const attackInfo = this.executeAttack(carSquareInst, attack);
        // Revisa si el carro quedo destruid
        if (attackInfo["isCarDestroyed"]) {
            // Se va a quitar el carro del tablero en otro lugar. Esto es para tener la informacion de
            // la data del carro sin incurrir a hacer mas variables
            console.log("El carro quedo destruido!");
            carDestroyed = true;
        }

        // Le baja energia a la arma que se uso para el ataque
        //PlayerActions.consumePowerForActionInPlayer(currentPlayer);


        const isDischarged = weaponSquareInst.consumeEnergy();
        // Quita la carta del tablero si ya llego a cero de energia
        if (isDischarged) {
            console.log("El arma quedo descargada");
            weaponDischarged = true;
            BoardClick.removeWeaponOnBoard(weaponSquare);
            //removeWeaponSquareFromBoard(currentPlayer, zone, squareNumber);
        }

        // Actualiza la Carga
        //PlayerActions.generateChargeForPlayer(currentPlayer);

        //GameValuesDisplay.updateChargeValue();
        //consumeChargeWhenAttack(currentPlayer);
        GameValuesDisplay.updateChargeValue();

        // Actualiza el Poder (el valor cambiado en pantalla)
        GameValuesDisplay.updatePowerValue();
        // Remueve todos los selectores
        BoardClick.removeAllSelectors();
        // Muestra la accion que se acaba de hacer en pantalla
        DisplayCardInformation.attackInformation(
            document.getElementById("card-selected-information"),
            carSquare,
            chargeValue,
            attack,
            attackInfo["isCarDestroyed"],
            weaponDischarged,
            carSquareInst
        );
        // Se muestra en las notas del juego
        console.log("Ataque: " + attack);
        console.log(attackInfo);
        GameNotesDisplay.addAttackActionNote(
            attackingCarSquare,
            carSquare,
            weaponSquare,
            chargeValue,
            attack,
            attackInfo["beforeCarHealth"],
            attackInfo["afterCarHealth"],
            carSquareInst,
            attackingCarSquareInst,
            weaponSquareInst
        );

        /*
        if (carDestroyed) {
            // Ya quita de verdad el carro destruido en el tablero despues de usar la informacion para el metodo anterior
            // Esta funcion devuelve las armas que estaban en el carro
            Nitro.syncNitroClass(carSquareInst, false);
            const weapons = BoardClick.removeCarOnBoard(carSquare);
            // Elimina el carro del jugador afectado, y actualiza el valor en la ventana de informacion
            //const affectedPlayer = carSquare.id.slice(0, 7);
            StateGame.removeCarFromPlayer(affectedPlayer);
            GameInformationDisplay.updateCurrentCarsPlayer(affectedPlayer);
            // Le devuelve las armas al jugador afectado
            // (Porque carajos no marca error cuando no pongo la cantidad de atributos necesarios????????)
            if (LoadConfig.loadReturnWeapons() === true) {
                this.returnWeaponsToDeck(affectedPlayer, weapons);
            }
            // Le da nitro de recompensa al jugador que destruyo el carro. Actualiza el valor en la ventana de informacion
            await PlayerActions.giveNitroAfterDestroyedCar(currentPlayer);
            GameValuesDisplay.updateNitroValue();
            // Le quita la estetica a la casilla
            carSquare.classList.remove("car-nitro-activated");
        }
        */
    }

    // Prepara todo para atacar
    static prepareForAttack(weaponSquare, player, zoneNumber, squareNumber, weaponSquareInst) {
        const carSquareInst = getCarSquareInst(weaponSquareInst.player, weaponSquareInst.zone - 1);
        if (!PlayerActions.canPayForAction(player, "attack", carSquareInst)) {
            // Avisar al usuario despues
            console.log("Sin poder requerido");
            //const weaponPosData = weaponSquare.getBoundingClientRect().toJSON();
            //console.log(weaponPosData);
            DisplayMessageBoxes.createTemporalText(weaponSquare, "No hay poder suficiente para atacar!");

        } else if (weaponSquareInst.energy <= 0) {
            // Tambien avisar al usuario despues (aunque esto es dificil)
            console.log("La arma no tiene la energia suficiente");
        // Ya prepara la pagina para atacar
        } else {
            // Consigue la carga del jugador
            //const charge = PlayerActions.getChargeFromPlayer(player);
            const carSquareInst = getCarSquareInst(player, (zoneNumber - 1));
            const charge = getChargeForUse(player);
            // Incremento de ataque del arma
            //const carSquare = BoardClick.getCarSquareFromWeaponSquare(weaponSquare);
            //const attackBuff = Number(carSquare.dataset.attBuff);
            const attackBuff = carSquareInst.attBuff;
            const attackNitroIncrease = carSquareInst.isNitroActive() ? parseInt(carSquareInst.nitroAttack) : 0;
            // Momento JS esto...
            const attack = weaponSquareInst.attack(weaponSquareInst.level, charge - 1);
            console.log("Aumento de ataque:", attackBuff);
            AttackValues.setAttackValues(charge, attack, zoneNumber, squareNumber, attackBuff, attackNitroIncrease);
        }
    }
    // Le regresa las cartas de arma a un jugador, usado cuando un carro es destruido
    static returnWeaponsToDeck(player, weapons) {
        console.log(weapons);
        weapons.forEach((weapon) => {
            PlayerActions.addWeaponToPlayerDeck(player, weapon);
        })
    }

    // Ejecuta un ataque y maneja todo lo que tiene que ver si llega a ser destruido
    // esto es para que en otros lugares puedan causar daño
    static executeAttack(carSquareInst, damage) {
        const beforeAttackCarHealth = carSquareInst.health;
        carSquareInst.takeDamage(damage);
        const afterAttackCarHealth = carSquareInst.health
        const carDestroyed = carSquareInst.isDestroyed();
        console.log(carDestroyed);

        if (carDestroyed) {
            console.log("Carro destruido!");
            // Ya quita de verdad el carro destruido en el tablero despues de usar la informacion para el metodo anterior
            // Esta funcion devuelve las armas que estaban en el carro
            const carSquare = getCarSquareDomFromInst(carSquareInst);
            const affectedPlayer = carSquareInst.player;
            Nitro.syncNitroClass(carSquareInst, false);
            const weapons = BoardClick.removeCarOnBoard(carSquare);
            // Elimina el carro del jugador afectado, y actualiza el valor en la ventana de informacion
            //const affectedPlayer = carSquare.id.slice(0, 7);
            StateGame.removeCarFromPlayer(affectedPlayer);
            GameInformationDisplay.updateCurrentCarsPlayer(affectedPlayer);
            // Le devuelve las armas al jugador afectado
            // (Porque carajos no marca error cuando no pongo la cantidad de atributos necesarios????????)
            if (LoadConfig.loadReturnWeapons() === true) {
                this.returnWeaponsToDeck(affectedPlayer, weapons);
            }
            // Le da nitro de recompensa al jugador que destruyo el carro. Actualiza el valor en la ventana de informacion
            PlayerActions.giveNitroAfterDestroyedCar(StateGame.getCurrentPlayer());
            GameValuesDisplay.updateNitroValue();
            // Le quita la estetica a la casilla
            
            carSquare.classList.remove("car-nitro-activated");
        }

        return {
            "beforeCarHealth": beforeAttackCarHealth,
            "afterCarHealth": afterAttackCarHealth,
            "isCarDestroyed": carDestroyed
        };
    }
}
