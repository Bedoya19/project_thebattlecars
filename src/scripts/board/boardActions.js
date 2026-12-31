import { Player1 } from "../players/player1.js";
import { Player2 } from "../players/player2.js";
import { PlayerActions } from "../players/playerActions.js";
import { DisplayCardsInDeck } from "../display/deckDisplay.js";
import { DisplayCardInformation } from "../display/displayCardInformation.js";
import { GameNotesDisplay } from "../display/gameNotesDisplay.js";
import { Attack } from "../battle/attack.js";
import { AttackValues } from "../battle/attackValues.js";

import { MainGame } from "../game/mainGame.js";
import { WeaponCard } from "../models/cards/WeaponCard.js";
import { DisplayMessageBoxes } from "../display/displayMessageBoxes.js";
import { StateGame } from "../game/stateGame.js";
import { Reason } from "../models/constants/enums.js";
import { CardSelection } from "../game/cardSelection.js";
import { CarCard } from "../models/cards/cars/CarCard.js";
import { BoardSquareFactory } from "./boardData/boardSquareFactory.js";
import { getAllWeaponSquaresFromZone, getCarSquareInst, getCarSquaresFromBoard, getWeaponSquareInst, removeCarSquareFromBoard, removeWeaponSquareFromBoard, setWeaponSquareInst } from "./boardData/boardManager.js";
import { BaseCarCard } from "../models/cards/cars/BaseCarCard.js";
import { ActionWindow } from "../game/actionWindow.js";
import { ActionWindowDisplay } from "../display/ActionWindowDisplay.js";

export class BoardClick {
    // Cuando se hace click en una casilla de carro
    static async clickOnCarSquare(event) {
        const carSquare = event.currentTarget;
        //const carZone = carSquare.id.slice(23);

        // Revisa si se va a atacar. Si es asi, hace la funcion de atacar, sino, sigue con el procedimeinto normal de revisar
        // la colocacion de una carta y/o la informacion de esta
        if ((AttackValues.getPrepareAttack() === true) && (carSquare.id.slice(0, 7) !== StateGame.getCurrentPlayer())) {
            console.log("Se atacara!!!");
            await Attack.attack(carSquare);
        } else {
            BoardClick.createCarCard(carSquare);
        }

    }

    static createCarCard(carSquare) {
        // Saco de aqui mismo los datos necesarios
        const carCard = CardSelection.get();
        //const cardGeneralInformation = document.getElementById("card-selected-general-information");
        //const squarePlayer = this.createImgInBoard(carSquare);
        const squarePlayer = GetDataFromSquare.getPlayerFromSquare(carSquare);
        const carZone = carSquare.id.slice(23);
        const cardInformation = document.getElementById("card-selected-information");
        try {
            // Consigue un guevo de valores del Document para hacer los cambios respectivos en la pagina
            // (no supe hacer algo mejor, para bien y para mal).
            // Primero se consigue los datos necesarios para revisar la disponiblidad de la casilla
            const currentPlayer = StateGame.getCurrentPlayer();

            console.log(squarePlayer);
            const carBoardPlayer = carSquare.classList[2];
            console.log(carBoardPlayer);

            //console.log("Zone " + carSquare.id.slice(23));

            // Revisa que se pueda poner la carta:
            //const validPower = MainGame.calculatePowerForAction(currentPlayer);
            //console.log(cardInformationc.outerHTML);
            const checkCarValidation = checkBoard.checkCarSquareAvailability(carBoardPlayer, currentPlayer, carSquare);
            console.log(checkCarValidation);
            if (checkCarValidation.ok) {
                // El resto de los datos

                const currentDeck = document.getElementById("deck-icon-current");
                const deckCards = document.getElementById("deck-cards")
                //const cardObj = JSON.parse(cardGeneralInformation.dataset.card);
                const cardObj = JSON.parse(carCard.convertCarCardToJSON());
                console.log(cardObj);
                const action = "putCarCard";
                if (!ActionWindow.isActionAllowed(action)) return;
                if (!PlayerActions.spendPower(currentPlayer)) return;

                ActionWindow.removeActionsAllowed(action);
                ActionWindow.reduceActions();
                //ActionWindowDisplay.sync();

                // Agrega la carta al tablero
                const carSquareInst = BoardSquareFactory.createCarSquare(carCard, currentPlayer, (carZone - 1));
                // Abre el ActionWindow (si aplica)
                ActionWindow.openActionWindow(carSquareInst);
                ActionWindowDisplay.onWindowOpened();
                console.log(carSquareInst);
                this.putCarOnBoard(carSquare, cardObj);
                // Elimina la carta del deck
                const deck = PlayerActions.getDeckFromPlayer(currentPlayer, "cars");
                const deckIndex = deck.indexOf(carCard);
                //Player1.deleteFromDeck("cars", deckIndex);
                PlayerActions.removeCardInDeck(squarePlayer, "cars", deckIndex);
                // Reinicia el mazo si se esta mostrando el deck de carros
                DisplayCardsInDeck.refreshDeckDisplay(squarePlayer, "cars");
                console.log("carta agregada exitosamente!");
                CardSelection.clean();
                // Actualiza el div de informacion para mostrar la mas reciente carta puesta en el tablero
                //console.log(carSquareInst.toJSON());
                DisplayCardInformation.displayCarCardInformationBoard(
                    cardInformation,
                    carSquare,
                    carSquareInst
                );
                // Agrega las notas necesarias
                GameNotesDisplay.carOnBoardTurnNotes(squarePlayer, carSquare.id.slice(23), cardObj.name);
                GameNotesDisplay.addAdditionalCarNote(carSquareInst);
                this.removeValidCarSquare();
            } else {
                CardSelection.clean();
                if (getCarSquareInst(squarePlayer, (carZone - 1)) === null) {
                    DisplayCardInformation.displayEmptyCarSquare(cardInformation, carSquare, squarePlayer);
                    return;
                }
                console.log("Error en poner la carta");
                console.log(checkCarValidation);

                // Condicion para mostrar el mensaje
                // (Si lo hago en general, rompo algo)
                if (checkCarValidation.reason === Reason.NO_POWER) {
                    DisplayMessageBoxes.createTemporalText(carSquare, checkCarValidation.msg);
                    this.removeValidCarSquare();
                    //DisplayCardInformation.displayEmptyCarSquare(cardInformation, carSquare, squarePlayer);
                    // Este return evita errores raros (no entendi muy bien porque, pero lo evita)
                    return;
                }
                // Yo de pendejo, tengo que mostrar la informacion de la carta, sin importar de que jugador sea
                // Igualmente toca revisar si esta vacio cuando esta en las cartas del otro jugador
                if (getCarSquareInst(squarePlayer, (carZone - 1)) !== null) {
                    console.log("Esta es una casilla vacia de carro del otro jugador.");
                }
                //console.log(checkBoard.checkCarSquareAvailability(carBoardPlayer, currentPlayer, carSquare)[1]);

                //console.log(carSquare.firstElementChild.src);
                // Muestra la informacion del carro que se hizo clic
                // (Sorpresivamente funciona bien sin ninguna carta seleccionada)
                const zone = Number(carSquare.id.slice(23));
                const carSquareInst = getCarSquareInst(squarePlayer, (zone - 1));
                DisplayCardInformation.displayCarCardInformationBoard(
                    cardInformation,
                    carSquare,
                    carSquareInst
                );
            }
        }
        catch (e) {
            // Si hubo un error, lo mas probable es que fuera que el JSON estuviera undefined, entonces esto se muestra
            // (Esto en algun momento tambien se tendra que mostrar al usuario)
            //console.log(e, "Ninguna carta seleccionada! Mostrar aqui que la casilla es del jugador X de la zona Y");
            console.log(e);
            this.removeAllSelectors();
            CardSelection.clean();
            //DisplayMessageBoxes.createTemporalText(carSquare, "Ninguna cara seleccionada!");
            DisplayCardInformation.displayEmptyCarSquare(cardInformation, carSquare, squarePlayer);
        }
    }

    // Cuando se hace click a una casilla de arma
    // Nuevo metodo mas limpio
    static clickOnWeaponSquare(event) {
        // Consigue todos los datos correspondientes del para la arma
        const weaponSquare = event.currentTarget;
        const squarePlayerAndZone = BoardClick.getPlayerAndZoneFromWeaponSquare(weaponSquare);
        const weaponNumber = Number(weaponSquare.dataset.weaponNumber);
        const cardSelected = CardSelection.get();

        const currentPlayer = StateGame.getCurrentPlayer();

        const weaponSquareInst = GetDataFromSquare.getWeaponSquareInstFromDOM(weaponSquare);

        const cardGeneralInformation = document.getElementById("card-selected-general-information");
        const cardInformation = document.getElementById("card-selected-information");

        console.log(weaponSquare, weaponNumber, cardSelected, weaponSquareInst);

        const carSquareInst = getCarSquareInst(
            squarePlayerAndZone["squarePlayer"],
            Number(squarePlayerAndZone["squareZone"]) - 1
        );

        // Casilla no es vacia, mostrar la informacion de la carta
        const action = "putWeaponCard";
        if (weaponSquareInst !== null) {
            DisplayCardInformation.displayWeaponCardInformationBoard(cardInformation, weaponSquare, weaponSquareInst);
            return
        }
        if (cardSelected === null) {
            DisplayCardInformation.displayEmptyWeaponSquare(cardInformation, weaponSquare, squarePlayerAndZone["squarePlayer"]);
            return;
        }
        if (!checkBoard.checkWeaponSquareAvailability(weaponSquare, weaponSquare.id, currentPlayer, cardGeneralInformation).ok) {
            // Despues poner algunos condicionales adicionales
            console.log("No se puede poner la carta")
            return;
        }
        if (!ActionWindow.isActionAllowed("putWeaponCard", carSquareInst)) {
            console.log("No esta permitido!");
            return;
        }
        if (!PlayerActions.payForAction(currentPlayer, action, carSquareInst)) {
            console.log("No hay poder!");
            return;
        }

        ActionWindow.removeActionsAllowed(action);
        ActionWindow.reduceActions();
        //ActionWindowDisplay.sync();

        // Crea la casilla de carro (metodo aparte)
        BoardClick.createWeaponCard(weaponSquare, cardSelected, currentPlayer, squarePlayerAndZone["squareZone"], weaponNumber);

        BoardClick.removeValidWeaponSquare();
    }

    static createWeaponCard(weaponSquare, cardSelected, player, zone, weaponNumber) {
        console.log(cardSelected);
        // Objeto como "titere" para mandar a putWeaponOnBoard (para que esta solo la mande al metodo de crear la imagen, NO toca el dataset)
        const imageObj = { image: cardSelected.image };
        BoardClick.putWeaponOnBoard(weaponSquare, imageObj);

        const weaponSquareInst = setWeaponSquareInst(player, (zone - 1), (weaponNumber - 1), cardSelected);

        console.log(weaponSquareInst);
        console.log(weaponSquareInst.allAttacks);
        console.log(weaponSquareInst.materials);

        const cardGeneralInformation = document.getElementById("card-selected-general-information");

        // Se elimina la carta del mazo
        // (tal vez puede ser una funcion con carCard...)
        const squarePlayer = GetDataFromSquare.getPlayerFromSquare(weaponSquare);
        const deck = PlayerActions.getDeckFromPlayer(squarePlayer, "weapons");
        const deckIndex = deck.indexOf(cardSelected);
        //Player1.deleteFromDeck("cars", deckIndex);
        PlayerActions.removeCardInDeck(squarePlayer, "weapons", deckIndex);

        // Reinicia el mazo si se esta mostrando el deck de carros
        DisplayCardsInDeck.refreshDeckDisplay(player, "weapons");

        // Reducir capacidad del carro
        const carSquareInst = getCarSquareInst(player, (zone - 1))
        carSquareInst.reduceCapacity();

        BoardClick.removeAllSelectors();

        const cardInformation = document.getElementById("card-selected-information");
        console.log(weaponSquareInst);
        DisplayCardInformation.displayWeaponCardInformationBoard(
            cardInformation,
            weaponSquare,
            weaponSquareInst
        );

        CardSelection.clean();

        // Agrega las notas de colocar el arma
        GameNotesDisplay.weaponOnBoardTurnNotes(weaponSquareInst.player, carSquareInst.name, weaponSquareInst.name);
    }

    // Este sera puesto en comentario para obligar que funcione correctamente
    /* static clickOnWeaponSquare(event) {
        //console.log("hola");
        const weaponSquare = event.currentTarget;

        const cardGeneralInformation = document.getElementById("card-selected-general-information");

        const squarePlayerAndZone = BoardClick.getPlayerAndZoneFromWeaponSquare(weaponSquare);
        const cardInformation = document.getElementById("card-selected-information");

        console.log(`${squarePlayerAndZone["squarePlayer"]}, zona ${squarePlayerAndZone["squareZone"]}`);

        BoardClick.removeValidWeaponSquare();
        // Despues agregar lo de eliminar la estetica esta
        //console.log(checkBoard.checkForCarCapacity(squarePlayer, squareZone));
        try {
            const currentPlayer = StateGame.getCurrentPlayer();
            //const weaponBoardPlayer = weaponSquare.classList[0];
            if (checkBoard.checkWeaponSquareAvailability(weaponSquare, weaponSquare.id, currentPlayer, cardGeneralInformation).ok) {

                // Datos generales
                // (Tal vez fusionar en algun momento con la otra funcion de arriba...?)
                // A final de todo, es bastante parecido al codigo de arriba, yo creo que se puede resumir ciertos temas.
                // Pero primero tiene que funcionar lo de poner armas
                const currentDeck = document.getElementById("deck-icon-current");
                const deckCards = document.getElementById("deck-cards");
                const cardObj = JSON.parse(cardGeneralInformation.dataset.card);

                if (!PlayerActions.spendPower(currentPlayer)) return;

                BoardClick.putWeaponOnBoard(weaponSquare, cardObj);

                const deckIndex = cardGeneralInformation.dataset.cardId.slice(10);
                //Player1.deleteFromDeck("weapons", deckIndex)
                PlayerActions.removeCardInDeck(squarePlayerAndZone["squarePlayer"], "weapons", deckIndex);

                if (currentDeck.dataset.deck === "weapons") {
                    console.log("reiniciar mazo...");
                    deckCards.innerHTML = "";

                    DisplayCardsInDeck.showDeckOfCards(deckCards, PlayerActions.getDeckFromPlayer(squarePlayerAndZone["squarePlayer"], "weapons"), cardInformation);
                }

                // Edita carSquare para quitarle capacidad al carro
                //console.log(`${squarePlayer}-zone${squareZone}-card-car-${squareZone}`);
                const carSquare = BoardClick.getCarSquareFromWeapon(squarePlayerAndZone["squarePlayer"], squarePlayerAndZone["squareZone"]);
                //const carSquare = document.getElementById(`${squarePlayer}-zone${squareZone}-card-car-${squareZone}`);
                //console.log(squarePlayerAndZone);
                const carSquareInst = getCarSquareInst(squarePlayerAndZone["squarePlayer"], (Number(squarePlayerAndZone["squareZone"]) - 1));
                console.log(carSquare);
                console.log(carSquareInst);
                //carSquare.dataset.capacity = parseInt(carSquare.dataset.capacity) - 1;
                carSquareInst.reduceCapacity();

                console.log("carta de arma agregada exitosamente!");

                DisplayCardInformation.displayWeaponCardInformationBoard(
                    cardInformation,
                    weaponSquare,
                    squarePlayerAndZone["squarePlayer"],
                    cardObj.image,
                    cardObj.name,
                    cardObj.description
                );

                GameNotesDisplay.weaponOnBoardTurnNotes(squarePlayerAndZone["squarePlayer"], carSquareInst.name, cardObj.name);
            } else {
                // Despues se muestra la informacion del arma aqui

                DisplayCardInformation.displayWeaponCardInformationBoard(
                    cardInformation,
                    weaponSquare,
                    squarePlayerAndZone["squarePlayer"],
                    weaponSquare.firstElementChild.src,
                    weaponSquare.dataset.name,
                    weaponSquare.dataset.description
                );
            }
        }
        catch (e) {
            // Si hubo un error, una vez mas, es probable que fuera el JSON de la carta estuviera indefinida.
            console.log("Error", e);
            //console.log("hola");
            BoardClick.removeAllSelectors();
            DisplayCardInformation.displayEmptyWeaponSquare(cardInformation, weaponSquare, squarePlayerAndZone["squarePlayer"]);
        }
    } */

    // Consigue el jugador y zona del id de una casilla de arma
    static getPlayerAndZoneFromWeaponSquare(weaponSquare) {
        return {
            "squarePlayer": weaponSquare.id.slice(0, 7),
            "squareZone": weaponSquare.id.slice(12,13)
        }
    };
    static getCarSquareFromWeapon(squarePlayer, squareZone) {
        return document.getElementById(`${squarePlayer}-zone${squareZone}-card-car-${squareZone}`);
    }
    // Fusiona los anteriores dos metodos. Consigue la casilla de carro de una casilla de arma
    // (Tal vez refractorize algo despues)
    static getCarSquareFromWeaponSquare(weaponSqure) {
        const weaponData = this.getPlayerAndZoneFromWeaponSquare(weaponSqure);
        return this.getCarSquareFromWeapon(weaponData["squarePlayer"], weaponData["squareZone"]);
    }

    // Pone una imagen en una casilla
    // (tal vez poner en una futura clase de estandarizar elementos HTML)
    static createImgInBoard(carObj) {
        const cardImage = document.createElement("img");
        // Lo mas probable es que esto cambie despues
        cardImage.src = `${carObj.image}`;
        cardImage.classList.add("image-board");
        return cardImage;
    }

    // Poner una carta de carro en el tablero, con sus respecitvos valores
    // (!OJO!, esta funcion solo permite la version JSON de los datos del carro, NO un objeto de la clase)
    static putCarOnBoard(carSquare, carObj) {
        carSquare.appendChild(this.createImgInBoard(carObj));


        // Data del carro
        /*
        this.changeCarDataOnBoard(carSquare,
            carObj.name,
            carObj.health,
            carObj.capacity,
            carObj.nitro[0],
            carObj.nitro[1],
            carObj.nitroBuff[0],
            carObj.nitroBuff[1],
            carObj.attBuff,
            carObj.description
        ) */
    }

    // Quitar una carta de carro del tablero
    // Se va a usar cuando cuando la carta sea destruida
    static removeCarOnBoard(carSquare) {
        carSquare.innerHTML = "";

        // La data se va volver undefined
        /*
        this.changeCarDataOnBoard(carSquare,
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined"
        );
        */


        // Elimina todas las armas del tablero que estan adjuntas al carro
        const weaponSquares = this.getWeaponSquaresFromCarSquare(carSquare);
        // Igualmente toca sacar el jugador por los siguientes temas
        const player = GetDataFromSquare.getPlayerFromSquare(carSquare);
        const zone = Number(carSquare.id.slice(23));

        console.log(player, zone);

        //console.log(weaponSquares);
        let weaponsFromCarDestroyed = [];
        for (const weaponSquare of weaponSquares) {
            //console.log(weaponSquare.dataset.name);
            //weaponsFromCarDestroyed.push(PlayerActions.getWeaponFromStorageFromPlayer(player, weaponSquare.name));
            console.log(weaponSquare);
            const weaponSquareDOM = document.getElementById(`${weaponSquare.player}-zone${weaponSquare.zone}-card-weapon-${weaponSquare.weaponNumber}`);
            weaponsFromCarDestroyed.push(weaponSquare.card);
            //Player2.getWeaponFromStorage(weaponSquare.dataset.name);
            this.removeWeaponOnBoard(weaponSquareDOM);
        }

        removeCarSquareFromBoard(player, (zone - 1));

        return weaponsFromCarDestroyed;
    }
    // Consigue todas las armas de una zona en especifico
    // Esta funcion simplemente solo existe para simplicidad
    // Tambien, filtra las casillas vacias para no poner undefined casillas que ya estan undefined
    static getWeaponSquaresFromCarSquare(carSquare) {
        const player = GetDataFromSquare.getPlayerFromSquare(carSquare);
        const zone = Number(carSquare.id.slice(23)) - 1;
        // For loop que filta las casillas que no estan vacias, es decir, que tienen un arma
        var nonEmptySquares = [];
        const squares = getAllWeaponSquaresFromZone(player, zone);
        for (var i = 0; i < squares.length; i++) {
            if (squares[i] !== null) {
                console.log("Casilla no vacia");
                nonEmptySquares.push(squares[i]);
            }
        }
        return nonEmptySquares;
    }

    // Cambiar la data del carro
    static changeCarDataOnBoard(carSquare, name, health, capacity, nitroQuantity, nitroDuration, nitroResistance, nitroAttack, attackBuff, description) {
        // Lo peor es que esto fue una buena idea, si es necesario agregar un dato mas, aqui se agrega con minima
        // interferencia de algo.
        carSquare.dataset.name = name;
        carSquare.dataset.health = health;
        carSquare.dataset.maxHealth = health;
        carSquare.dataset.capacity = capacity;
        carSquare.dataset.maxCapacity = capacity;
        /*
        Este valor en especifico (data-nitro) es el que determina si el nitro esta activado o no.
        Si esta en 0, es que esta desactivado, si esta en otro numero, significa que esta activado y es cuantas rondas faltan para desactivarse
        */
        carSquare.dataset.nitro = 0;
        carSquare.dataset.nitroQuantity = nitroQuantity;
        carSquare.dataset.nitroDuration = nitroDuration;
        carSquare.dataset.nitroResistance = nitroResistance;
        carSquare.dataset.nitroAttack = nitroAttack;
        carSquare.dataset.attBuff = attackBuff;
        carSquare.dataset.description = description;
        /*
            Esta funcion nisiquiera esta para ahorrar codigo, es solo para no ser tan muralla de codigo clickOnCarSquare(), que en acciones
            ni siquiera es una funcion complicada
        */
    }

    // Poner una carta de arma en el tablero, con sus respectivos
    // (LO MISMO CON EL ANTERIOR, solo permite la version JSON de los datos, no el objeto cardWeapon)
    static putWeaponOnBoard(weaponSquare, weaponObj) {
        // Aunque se ve chistoso, es la mejor forma que se me ocurre hacer esto.
        // Agrega la imagen en el div
        weaponSquare.appendChild(this.createImgInBoard(weaponObj));

        // Cambia la data del div para la respectiva arma
        /*this.changeWeaponDataOnBoard(
            weaponSquare,
            weaponObj.name,
            weaponObj.description,
            weaponObj.energy,
            JSON.stringify(weaponObj.attacks),
            JSON.stringify(weaponObj.materials)
        ) */
    }

    // Quita una carta de arma del tablero
    static removeWeaponOnBoard(weaponSquare) {
        const weaponPlayerAndZone = this.getPlayerAndZoneFromWeaponSquare(weaponSquare);

        // Elimina la instancia del tablero
        console.log("quitar arma:", weaponPlayerAndZone["squarePlayer"], Number(weaponPlayerAndZone["squareZone"]) - 1, Number(weaponSquare.dataset.weaponNumber) - 1);
        removeWeaponSquareFromBoard(weaponPlayerAndZone["squarePlayer"], Number(weaponPlayerAndZone["squareZone"]) - 1, Number(weaponSquare.dataset.weaponNumber) - 1);

        // Deja la casilla vacia
        weaponSquare.innerHTML = "";
        // Deja toda la data del carro en "undefined"
        /*
        this.changeWeaponDataOnBoard(
            weaponSquare,
            "undefined",
            "undefined",
            "undefined",
            "undefined",
            "undefined"
        ); */
        // Agrega capacidad al carro ya que ya se descarto un arma
        //const carSquare = this.getCarSquareFromWeapon(weaponPlayerAndZone["squarePlayer"], weaponPlayerAndZone["squareZone"]);
        //++carSquare.dataset.capacity;
        const carSquareInst = getCarSquareInst(weaponPlayerAndZone["squarePlayer"], (Number(weaponPlayerAndZone["squareZone"]) - 1));
        carSquareInst.increaseCapacity();


    }

    // Cambiar la data del div de arma
    static changeWeaponDataOnBoard(weaponSquare, name, description, energy, attacks, materials) {
        // Datos de la carta
        weaponSquare.dataset.name = name;
        weaponSquare.dataset.description = description;
        // Me toco crear maxEnergy para la mejora de las armas
        weaponSquare.dataset.energy = energy;
        weaponSquare.dataset.maxEnergy = energy;
        weaponSquare.dataset.attacks = attacks;
        // El valor del nivel del arma
        weaponSquare.dataset.level = 0;
        weaponSquare.dataset.materials = materials;
    }

    // Muestra las casillas validas de carro para el jugador
    static showValidCarSquares(player, carSquares) {
        // Si el poder es 0, no muestra las casillas validas
        if (PlayerActions.getPowerFromPlayer(player) <= 0) return;
        for (const carSquare of carSquares) {
            //console.log(carSquare);
            const carZone = Number(carSquare.id.slice(23));
            if ((carSquare.id.slice(0, 7) === player) && (getCarSquareInst(player, (carZone - 1)) === null)) {
                //console.log(carSquare.dataset.name);
                console.log("Casilla permitida para el jugador");
                carSquare.classList.add("car-square-valid");
            }
        }
    }

    // Muestra las casillas para ataque
    static showAttackCarSquares(player, carSquares) {
        // Si el poder es 0, no muestra las casillas validas
        for (const carSquare of carSquares) {
            //console.log(carSquare);
            const carZone = Number(carSquare.id.slice(23));
            if ((carSquare.id.slice(0, 7) === player) && (getCarSquareInst(player, (carZone - 1)) !== null)) {
                //console.log(carSquare.dataset.name);
                console.log("Casilla permitida para el jugador");
                carSquare.classList.add("car-square-attack-valid");
            }
        }
    }

    // Quita la seleccion de casillas validas para carros
    static removeValidCarSquare() {
        // Sigue siendo una linea, pero TAL VEZ le tenga que agregar otras funciones.
        document.querySelectorAll(".car-square-valid, .car-square-attack-valid").forEach(carSquare => carSquare.classList.remove("car-square-valid", "car-square-attack-valid"));
    }

    // Muestra las casillas validas de arma para el jugador
    static showValidWeaponSquares(player) {
        // Si el poder es 0, no muestra las casillas validas
        if (PlayerActions.getPowerFromPlayer(player) <= 0) return;
        // Consigue los carSquares con espacio
        const carSquares = document.getElementsByClassName("card-board-car")
        for (const carSquare of carSquares) {
            const carZone = Number(carSquare.id.slice(23));
            if ((carSquare.id.slice(0, 7) === player) && (getCarSquareInst(player, (carZone - 1)) !== null)) {
                console.log(`Esta libre la zona ${carSquare.id.slice(23)}`);
                // Variables usados para showValidSquaresByZone()
                const squarePlayer = carSquare.id.slice(0, 7);
                const squareZone = carSquare.id.slice(23);
                const validZoneSquares = checkBoard.showValidSquaresByZone(carSquare, carSquare.id.slice(0, 7), carSquare.id.slice(23));

                if (!validZoneSquares) {
                    console.log("No tiene capacidad el carro!");
                    continue;
                }

                const carSquareInst = getCarSquareInst(player, carZone - 1);
                if (!ActionWindow.isActionAllowed("putWeaponCard", carSquareInst)) continue;

                if (ActionWindow.isActionFree("putWeaponCard", carSquareInst)) {
                    this.styleSpecificValidWeaponSquares(validZoneSquares, carSquareInst.card.carClass);
                } else {
                    this.styleValidWeaponSquares(validZoneSquares);
                }
            }
        }
        //console.log(carSquares);
    }

    // Pone el estilo de seleccion a las casillas de arma
    static styleValidWeaponSquares(weaponSquares) {
        weaponSquares.forEach(weaponSquare => weaponSquare.classList.add("weapon-square-valid"));
    }

    static styleSpecificValidWeaponSquares(weaponSquares, carClass) {
        weaponSquares.forEach(weaponSquare => weaponSquare.classList.add("weapon-square-valid", `weapon-square-valid-specific-${carClass}`));
    }

    // Quita la seleccion de casillas validas para armas
    static removeValidWeaponSquare() {
        // Muy probablemente lo puedo fusionar con el de remover la de los carros...
        //document.querySelectorAll(".weapon-square-valid").forEach(weaponSquare => weaponSquare.classList.remove("weapon-square-valid"));

        document.querySelectorAll(".weapon-square-valid").forEach(weaponSquare => {
            [...weaponSquare.classList]
                .filter(className => className.startsWith("weapon-square-valid"))
                .forEach(className => weaponSquare.classList.remove(className));
        });
    }
    // Siempre se me olvida el numero del .slice(), entonces esto se estandariza
    // (lamento informar de que esta funcion por alguna razon hace que explote algo del codigo, y no tengo ni idea porque)
    /*
    static getPlayerFromId(divPlayer) {
        return divPlayer.id.slice(0, 7);
    }
    */
    static removeAllSelectors() {
        this.removeValidCarSquare();
        this.removeValidWeaponSquare();
        AttackValues.resetAttackValues();
    }
}

// Esta clase revisa si la carta seleccionada puede ser puesta en el tablero
// Las limitantes pueden incluir desde casilla de jugador incorrecta, a capacidad maxima del carro (tal vez vayan a haber otras despues)
class checkBoard {
    // Revisa que la casilla del jugador sea la correcta
    // Devuelve true si el jugador es el mismo que se menciona, false si no es asi
    static checkPlayer(boardPlayer, currentPlayer) {
        if (boardPlayer.indexOf(currentPlayer) !== -1) {
            return true;
        }
        return false;
    }
    // Revisa que la casilla de carro no este ocupada
    // Devuelve True si esta vacia la casilla, false si esta ocupada
    static checkCarSpace(carSquare) {
        const player = GetDataFromSquare.getPlayerFromSquare(carSquare);
        const carZone = Number(carSquare.id.slice(23));
        console.log(carSquare);
        if (getCarSquareInst(player, (carZone - 1)) === null) {
            return true;
        }
        //DisplayMessageBoxes.createTemporalText(carSquare, "El espacio esta ocupado por otro carro!");
        console.log("Espacio ocupado");
        return false;
    }
    // Junta las dos anteriores, revisa si se puede poner una carta de carro en la casilla seleccionada del tablero
    // Devuelve el error exacto de lo que esta mal, si detecta que no puede colocar el carro
    static checkCarSquareAvailability(boardPlayer, currentPlayer, carSquare, cardGeneralInformation) {
        if (!this.checkPlayer(boardPlayer, currentPlayer))
            return { ok: false, reason: Reason.OTHER_PLAYER, msg: "La casilla es del otro jugador!" };
        if (!this.checkCarSpace(carSquare))
            return { ok: false, reason: Reason.OCCUPIED, msg: "La casilla ya esta ocupada por otro carro" };
        //if (cardGeneralInformation.dataset.type !== "car")
        if (!CardSelection.isInstanceOf(BaseCarCard))
            return { ok: false, reason: Reason.WRONG_TYPE, msg: "..." };
        if (PlayerActions.getPowerFromPlayer(currentPlayer) < 1)   // solo lee, ya no gasta
            return { ok: false, reason: Reason.NO_POWER, msg: "Ya no se tiene poder!" };
        return { ok: true, reason: Reason.OK, msg: "..." };
    }

    // Revisa si la casilla de arma esta vacia
    // Devuelve true si esta vacia, false si esta ocupada
    static checkWeaponSpace(weaponSquare) {
        return GetDataFromSquare.getWeaponSquareInstFromDOM(weaponSquare) === null;
    }
    // Revisa si existe por lo menos una carta de carro puesta en el tablero
    // Devuelve true si efectivamente hay una carta de arma en el tablero (independiente de su disponibilidad)
    // false si no existe ninguna carta puesta en el tablero
    static checkForExistingCarsForWeapon(player) {
        return getCarSquaresFromBoard(player).length > 0;
        /*
        const carSquaresPlayer = document.getElementsByClassName(`card-board-car-${player}`);
        for (const carSquare of carSquaresPlayer) {
            if (!this.checkCarSpace(carSquare)) {
                // Por lo menos existe un carro en el jugador deseado, puede continuar
                return true;
            }
        }
        // Si llego a este punto es que no existe carro en el tablero, entonces debe de devolver false
        return false;*/
    }

    // Devuelve los carros actuales en el tablero
    // Esto sera usado para revisar disponiblidad para las armas, pero puede ser de gran ayuda para despues
    // (Esta funcion acaba de quedar depreciada por el refractor de las clases de casilla en el codigo)
    // (TAL VEZ pueda cambias en el futuro)
    /*
    static getCurrentCarsInBoard(player) {
        const carSquaresPlayer = document.getElementsByClassName(`card-board-car-${player}`);
        return Array.from(carSquaresPlayer).filter(carSquare => {
            return carSquare.dataset.health !== "undefined";
        })
    }
    */

    // Revisa si la zona con el carro puede tener mas armas
    // Si tiene casillas disponibles, las devuelve. Sino, devuelve un false
    static showValidSquaresByZone(carSquare, player, zone) {
        console.log(carSquare.dataset.capacity);
        if (!this.checkForCarCapacity(player, zone)) {
            // Se le tiene que decir al usuario
            return false;
        }
        /*
        if (carSquare.dataset.capacity <= 0) {
            // Esto se le tiene que avisar al usuario
            //console.log("No tiene capacidad el carro!");
            return false;
        }*/
        console.log(`El carro en la zona ${zone} tiene capacidad`);
        const weaponSquares = document.getElementsByClassName(`card-board-weapon-${player}-zone${zone}`);
        //console.log(Array.from(weaponSquares));
        // Devuelve las casillas que estan vacias.
        return Array.from(weaponSquares).filter(weaponSquare => {
            //return weaponSquare.dataset.name === "undefined";
            return this.checkWeaponSpace(weaponSquare);
        });
        //console.log(weaponSquares);
    }

    // Solamente revisa si en donde se hizo click (en la casilla de arma) se puede colocar un arma
    static checkForCarCapacity(player, zone) {
        console.log(player);
        console.log(zone);

        // Conseguir el jugador y zona del id de weaponSquare
        const carSquare = document.getElementById(`${player}-zone${zone}-card-car-${zone}`);
        const carSquareInst = getCarSquareInst(player, (zone - 1));
        if (carSquareInst === null) {
            // No existe carta de carro, igualmente no se puede poner
            return false;
        } else if (carSquareInst.capacity <= 0) {
            // Otra vez, se tiene que decir al usuario
            console.log("no tiene capacidad el carro!");
            return false;
        }
        // Irrelevante de la cantidad de capacidad faltante, por lo menos tiene.
        return true;
    }

    // Revisa que si se pueda poner una carta de arma en el tablero en una casilla en especifico
    static checkWeaponSquareAvailability(weaponSquare, boardPlayer, currentPlayer, cardGeneralInformation) {
        const carSquareInst = getCarSquareInst(currentPlayer, Number(weaponSquare.id.slice(12, 13)) - 1);
        if (!this.checkPlayer(boardPlayer, currentPlayer))
            return { ok: false, reason: Reason.OTHER_PLAYER, msg: "La casilla es del otro jugador!" };
        if (!this.checkWeaponSpace(weaponSquare))
            return { ok: false, reason: Reason.OCCUPIED, msg: "La casilla ya esta ocupada por otro carro" };
        if (!CardSelection.isInstanceOf(WeaponCard))
            return { ok: false, reason: Reason.WRONG_TYPE, msg: "La casilla es la incorrecta!" };
        if (!PlayerActions.canPayForAction(currentPlayer, "putWeaponCard", carSquareInst))   // solo lee, ya no gasta
            return { ok: false, reason: Reason.NO_POWER, msg: "Ya no se tiene poder!" };
        if (!this.checkForCarCapacity(currentPlayer, weaponSquare.id.slice(12, 13)))
            return { ok: false, reason: Reason.NO_CAPACITY, msg: "El carro no tiene suficiente capacidad para otra arma" };
        // Si todo sale bien, la carta se puede colocar en la casilla
        return { ok: true, reason: Reason.OK, msg: "..." };
    }
}
// Clase que consigue algunos datos especificos de las casillas
// Furiosa refractorizacion se aproxima, pero por ahora estare con esto
export class GetDataFromSquare {
    // Consigue el jugador de cualquier casilla
    static getPlayerFromSquare(square) {
        // De la manera que desarrolle el HTML, es constante que los primeros 8 caracteres sean del jugador en cuestion
        return square.id.slice(0, 7);
    }

    // Consigue la zona de una casilla de carro
    static getZoneFromCarSquare(carSquare) {
        // Esto devuelve el string completo (Ej: "zone2")
        // Esto es porque es generalmente usado el string junto en vez de usar el numero
        // en si
        // (Puedo crear un metodo que consigue el numero tho, seria despues)
        return carSquare.classList[3].slice(11);
    }

    // Consigue una instancia de casilla de arma usando el DOM
    static getWeaponSquareInstFromDOM(weaponSquare) {
        const { squarePlayer, squareZone } = BoardClick.getPlayerAndZoneFromWeaponSquare(weaponSquare);
        const weaponNumber = Number(weaponSquare.dataset.weaponNumber);
        return getWeaponSquareInst(squarePlayer, Number(squareZone) - 1, weaponNumber - 1);
    }
}
