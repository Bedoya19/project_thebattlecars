import { DataConversor } from "../models/constants/enums.js";
import { CarCard } from "../models/cards/cars/CarCard.js";
import { StandarizedDocCreation } from "./standardDoc/standarizedDocCreation.js";
import { BoardClick } from "../board/boardActions.js";
import { Attack } from "../battle/attack.js";
import { PlayerActions } from "../players/playerActions.js";
import { StateGame } from "../game/stateGame.js";
import { Nitro } from "../battle/nitro.js";
import { WeaponUpgrade } from "../battle/weaponUpgrade.js";
import { DeckUtils } from "../players/DeckUtils.js";
import { getChargeForDisplay } from "../game/chargeConfig/chargeMethodFactory.js";
import { CardSelection } from "../game/cardSelection.js";
import { EffectsInformationDisplay } from "./effectsInformationDisplay.js";

export class DisplayCardInformation {
    static displayInformationOnDeck(divElement, card, cardId) {
        console.log(card);
        const player = StateGame.getCurrentPlayer();
        // Esto tocara cambiarlo en algun momento para hacerlo mas POO
        switch (DataConversor.enumToString(card.type)) {
            case "car":
                const carJSON = card.convertCarCardToJSON();
                const carSquares = document.getElementsByClassName("card-board-car");
                //const player = document.getElementById("deck").dataset.player;
                BoardClick.showValidCarSquares(player, carSquares);
                this.displayCarCardInformationDeck(divElement, card, [carJSON, player], cardId);
                break;
            case "weapon":
                const weaponJSON = card.convertWeaponCardToJSON();
                const weaponSquares = document.getElementsByClassName("card-board-weapon");
                BoardClick.showValidWeaponSquares(player);
                this.displayWeaponCardInformationDeck(divElement, card, [weaponJSON, player], cardId);
                break;
            case "material":
                this.displayMaterialCardInformationDeck(divElement, card);
                break;
            case "power":
                break;
        }
    }

    // Formato base de la parte de arriba del display
    // Muy probablemente se termine usando para la inmensa mayoria de cosas para este display
    static mainCardInformation(player, image, name) {
        return `
            <div id="card-selected-main-information">
                <h2 id="card-selected-player" class="card-selected-information">${player}</h2>
                <div>
                    <h1 id="card-selected-name"></h1>
                </div>
                <div id="card-selected-image-div"><img id="card-selected-image" src="${image}" alt="${name}"></div>
            </div>
        `;
    }

    // Funcion de mostrar la desripcion de la carta
    static descriptionCardInformation(cardDescription) {
        return `
            <hr id="card-selected-bar">
            <p id="card-selected-description" class="card-selected-information">"${cardDescription}"</p>
        `
    }

    // Mostrar la informacion de una carta de carro del deck
    static displayCarCardInformationDeck(divElement, card, [json, player], cardId) {
        //console.log(card);
        // Esto es solo para mostrar la informacion de la carta en el deck.
        divElement.innerHTML = `
            ${this.mainCardInformation(this.convertPlayerString(player), card.image, card.name)}
            ${this.generalCarCardInformation(
                player,
                cardId,
                card.health,
                card.capacity,
                card.attBuff,
                card.nitro,
                card.nitroBuff,
                card.description,
                "deck",
                json
            )}
        `;
        divElement.append(
            StandarizedDocCreation.dataCollectionProcesor(card.getSpecificInfo())
        );
        divElement.innerHTML += this.descriptionCardInformation(card.description);
    }
    // Mostrar la informacion de una carta de carro del tablero
    static displayCarCardInformationBoard(divElement, carSquare, carSquareInst) {
        const zoneNumber = carSquareInst.zone;
        const squareNumber = carSquareInst.zone;
        console.log("Zona:", zoneNumber, "Casilla", squareNumber);

        divElement.innerHTML = `
            ${this.mainCardInformation(this.convertPlayerString(carSquareInst.player), carSquareInst.image, carSquareInst.name)}
            ${this.generalCarCardInformation(
                carSquareInst.player,
                squareNumber,
                `<span>${carSquareInst.health}</span> / <span>${carSquareInst.maxHealth}</span>`,
                `<span>${carSquareInst.capacity}</span> / <span>${carSquareInst.maxCapacity}</span>`,
                carSquareInst.attBuff,
                [carSquareInst.nitroQuantity, carSquareInst.nitroDuration],
                [carSquareInst.nitroResistance, carSquareInst.nitroAttack],
                carSquareInst.description,
                "board"
            )
            }
       `;
        divElement.append(
            StandarizedDocCreation.dataCollectionProcesor(carSquareInst.card.getSpecificInfo())
        );
        console.log(carSquareInst);
        if (carSquareInst.isNitroManual()) {
            divElement.appendChild(Nitro.createNitroButton(carSquareInst.player, zoneNumber, squareNumber, carSquare, carSquareInst));
        }
    }

    // Metodo general para el contenido general de la carta de carro (con esto se ahora bastantes lineas)
    // Anoto que "health" y "capacity" pueden llegar a ser o un numero, o una string (para mostrar el maximo de capacidad o vida).
    // Para, en mi vision, una mayor claridad, las estadisticas de nitro estaran divididas en 2 arrays, que son las siguientes
    // nitroStats[0]: nitroQuantity
    // nitroStats[1]: nitroDuration
    // nitroBuffs[0]: nitroResistance
    // nitroBuffs[1]: nitroAttack
    static generalCarCardInformation(player, carId, health, capacity, attBuff, nitroStats, nitroBuffs, cardDescription, origin, data) {
        console.log(player, carId, health, capacity, attBuff, nitroStats, nitroBuffs, cardDescription);
        return `
            <div id="card-selected-general-information" data-card='${data}' data-origin="${origin}" data-player="${player}" data-card-id="${carId}" data-type="car">
                <p id="car-selected-health" class="card-selected-information">
                    Vida: ${health}
                </p>
                <p id="car-selected-capacity" class="card-selected-information">
                    Capacidad: ${capacity}
                </p>
                <p id="car-selected-attackbuff" class="card-selected-information">
                    Aumento de ataque: ${attBuff}
                </p>
            </div>
        `;
    }

    // Mostrar la informacion de una carta de weapon del deck
    static displayWeaponCardInformationDeck(divElement, card, [json, player], cardId) {
        divElement.innerHTML = `
            ${this.mainCardInformation(this.convertPlayerString(player), card.image, card.name)}
            ${this.generalWeaponCardInformation(
                this.convertPlayerString(player),
                cardId,
                card.attacks,
                card.energy,
                card.materials,
                card.description,
                "deck",
                json,
                0,
                0,
                card.effects
            )}
        `;
    }

    // Mostrar la informacion de una carta de arma del tablero
    static displayWeaponCardInformationBoard(divElement, weaponSquare, weaponSquareInst) {
        console.log("Casilla de arma: ", weaponSquare);
        console.log("player de la instancia:", weaponSquareInst.player, weaponSquareInst);
        const parts = weaponSquare.id.split('-');
        const zoneNumber = parts[1].slice(4);
        const squareNumber = weaponSquare.id.at(-1);
        const player = weaponSquareInst.player;
        //const charge = (playerOriginal === StateGame.getCurrentPlayer())
        //    ? PlayerActions.getChargeFromPlayer(playerOriginal)
        //    : null;
        console.log("Zona:", zoneNumber, "Casilla", squareNumber);
        // Muy probablemente, cuando ya tenga todo funcionando correctamente, puedo fusionar algunas funciones repetitivas
        divElement.innerHTML = `
            ${this.mainCardInformation(this.convertPlayerString(player), weaponSquareInst.image, weaponSquareInst.name)}
            ${this.generalWeaponCardInformation(
                this.convertPlayerString(player),
                weaponSquare.id.slice(26),
                weaponSquareInst.allAttacks,
                weaponSquareInst.energy,
                weaponSquareInst.materials,
                weaponSquareInst.description,
                "board",
                undefined,
                weaponSquareInst.level,
                getChargeForDisplay(player),
                weaponSquareInst.card.effects
            )}
        `;
        //${Attack.createAttackButton(playerOriginal, zoneNumber, squareNumber, weaponSquare)}
        divElement.appendChild(Attack.createAttackButton(player, zoneNumber, squareNumber, weaponSquare, weaponSquareInst));
        divElement.appendChild(WeaponUpgrade.createUpgradeButton(player, zoneNumber, squareNumber, weaponSquare, weaponSquareInst));
    }

    // Esta funcion lo que hace es que SOLO RECIBE la dataset

    // Mostrar la informacion general de una carta de arma
    // Toca tener en cuenta que las listas de ataques y materiales se pasan a JSON, entonces tener eso en cuenta.
    static generalWeaponCardInformation(player, cardId, attacks, energy, materials, cardDescription, origin, data, level, charge, effects) {
        console.log(cardDescription);
        return `
                <div id="card-selected-general-information" data-card='${data}' data-origin="${origin}" data-player="${player}" data-card-id="${cardId}" data-type="weapon">
                    <div id="card-selected-attacks">
                        <p class="card-selected-information">Ataques:</p>
                        <div id="card-selected-attacks">
                            ${WeaponListStatsDisplay.displayWeaponAttacks(attacks, origin, level, charge, effects)}
                        </div>
                    </div>
                    <p id="card-selected-energy" class="card-selected-information">Energia: <span>${energy}</span></p>
                    <div>
                        <p id="card-selected-upgrade" class="card-selected-information">Materiales para mejorar:</p>
                        <div id="card-selected-materials">
                            ${WeaponListStatsDisplay.displayWeaponMaterials(materials)}
                        </div>
                    </div>
                    ${this.descriptionCardInformation(cardDescription)}
                </div>
        `;
    }

    // Mostrar la informacion de una carta de material del deck
    static displayMaterialCardInformationDeck(divElement, card) {
        // Es bastante sencillo, en teoria la descripcion dice lo que hace, pero tal vez cambie
        const materialInformationFormat = `
            ${this.mainCardInformation("Jugador 1", card.image, card.name)}
            <div id="card-selected-general-information">
                <p class="card-selected-information">${card.description}</p>
            </div>
        `
        divElement.innerHTML = materialInformationFormat;
    }

    // Funcion simple que lo unico que hace es reiniciar #card-selected-information para que no alla ninguna carta seleccionada
    static deselectCardInformation(divElement) {
        divElement.innerHTML = `
        <div id="card-selected-information">
            <h2 class="card-selected-information">Ninguna carta seleccionada</h2>
            <div id="card-selected-general-information" data.card="undefined" data-origin="undefined" data-player="undefined">
            </div>
        </div>
        `;
        // Si algo, quita la estetica de casillas validas
        // Me huele que en algun momento tendre que poner como un "observer" para hacer todas las cosas
        // que sean necesarios si se deselecciona una carta...
        BoardClick.removeAllSelectors();
        document.querySelector(".deck-card-selected")?.classList.remove("deck-card-selected");
        CardSelection.clean();
    }

    // Avisa el ataque que se acaba de hacer
    // carAttackedElement es la casilla del carro.
    // Va cambiar un poco cuando se pueda ya destruir un carro
    static attackInformation(divElement, carAttackedElement, charge, attack, carDestroyed, weaponDischarged, carAttackedInstance) {
        divElement.innerHTML = `
        <div id="card-selected-information">
            <h2 class="card-selected-information attack-information">Se acaba de atacar!</h2>
            ${this.carAfterAttacked(carAttackedElement, carDestroyed, charge, attack, carAttackedInstance)}
            ${this.weaponDischargedMessage(weaponDischarged)}
        </div>
        `
    }
    // Lo que le pasa al carro despues del ataque
    static carAfterAttacked(carAttackedElement, carDestroyed, charge, attack, carAttackedInstance) {
        if (carDestroyed) {
            // Mensaje que devuelve el carro destruido
            return `
            <h2 class="card-selected-information">${carAttackedInstance.name} fue atacado por un ataque de carga ${charge}, que cause un daño de ${attack}. ¡Suficiente para destruirlo!</h2>
            <h2 class="card-selected-information">Le quedarian al ${this.convertPlayerString(carAttackedElement.id.slice(0,7))} ${StateGame.geCarsFromPlayer(carAttackedElement.id.slice(0,7))} carros restantes</h2>
            `;
        }
        // Muestra un mensaje especial si el ataque que se intento hacer es 0
        if (attack === 0) {
            return `
            <h2 class="card-selected-information">Se intento atacar ${carAttackedInstance.name}, pero la carga ${charge} no fue suficiente para que el ataque fuera mayor a 0!</h2>
            <h2 class="card-selected-information">${carAttackedInstance.name} queda intacto.</h2>
            `;
        }
        // Mensaje normal que devuelve el carro
        return `
        <h2 class="card-selected-information">${carAttackedInstance.name} fue atacado por un ataque de carga ${charge}, que cause un daño de ${attack}</h2>
        <h2 class="card-selected-information">Le queda ${carAttackedInstance.health} de vida</h2>
        `;
    }
    // Lo que le pasa al arma despues del ataque
    static weaponDischargedMessage(weaponDischarged) {
        if (weaponDischarged) {
            return `<h2 class="card-selected-information">El arma quedo descargada</h2>`
        } else {
            return "<h2></h2>";
        }

    }
    // Mostrar una casilla vacia de carro
    static displayEmptyCarSquare(divElement, carSquare, squarePlayer) {
        divElement.innerHTML = `
        <div id="card-selected-information">
            <h2 class="card-selected-information">Casilla vacia de carro del ${this.convertPlayerString(squarePlayer)} en la zona ${carSquare.id.slice(23)}</h2>
            <div id="card-selected-general-information" data.card="undefined" data-origin="undefined" data-player="undefined">
            </div>
        </div>
        `;
    }

    // Mostrar una casilla vacia de arma
    static displayEmptyWeaponSquare(divElement, weaponSquare, squarePlayer) {
        divElement.innerHTML = `
        <div id="card-selected-information">
            <h2 class="card-selected-information">Casilla vacia de arma del ${this.convertPlayerString(squarePlayer)} en la zona ${weaponSquare.id.slice(12, 13)}</h2>
            <div id="card-selected-general-information" data.card="undefined" data-origin="undefined" data-player="undefined">
        </div>
        `
    }

    // Poner la informacion respectiva en las datas del div de informacion para que sepa de donde vino
    // data-card: La informacion JSON de la carta (si esta viene del deck)
    // data-origin: De donde vino la informacion de la carta. Del deck o del tablero
    // data-player: El dueño de la carta del jugador

    // Si es necesario, convierte un "player1" o "player2" a "Jugador 1" o "Jugador 2"
    // (Solo se permiten esas inputs)
    static convertPlayerString(player) {
        if (player === "player1" || player === "player2") {
            return (player === "player1") ? "Jugador 1" : "Jugador 2"
        } else {
            return undefined;
        }
    }

    // Mostrar la informacion del deck actual
    static getCurrentDeckInformation() {
        const cardInformation = document.getElementById("card-selected-information");

        const player = StateGame.getCurrentPlayer();
        const currentDeck = document.getElementById("deck-icon-current").dataset.deck;

        const deckCards = PlayerActions.getDeckFromPlayer(player, currentDeck);
        //console.log(deck);

        switch (currentDeck) {
            case "cars":
                cardInformation.innerHTML = ProcessDeckInformation.processCarDeck(deckCards, player);
                break;
            case "weapons":
                cardInformation.innerHTML = ProcessDeckInformation.processWeaponDeck(deckCards, player);
                break;
            case "materials":
                cardInformation.innerHTML = ProcessDeckInformation.processMaterialDeck(deckCards, player);
                break;
            default:
                console.log("Los poderes vendran proximamente!");
        }
    }
}

// Clase de las funciones de mostrar los ataques y los materiales de cada arma respectiva en un formato de lista, ya preparado para adjuntarlo a cualquier HTML
// Esta separada de DisplayCardInformation ya que no quiero se exportada por ahora al main.js
class WeaponListStatsDisplay {
    // Devolver los ataques de una arma en formato HTML
    // Ahora, en vez de la carta, se recibe solamente la lista de ataques
    static displayWeaponAttacks(weaponAttacks, origin, level, charge, weaponEffects = null) {
        const attackList = this.createUlElementForWeapon("attacks");

        console.log(origin, level);

        for (let i = 0; i < weaponAttacks.length ; i++) {

            // Crea una string bonita de cada elemento de attackValues, tambien agrega un resaltado en el ataque respectivo
            //const attackValues = weaponAttacks[i].join(", ");
            //if (getChargeForDisplay())
            let effectFileList;
            if (weaponEffects !== null) {
                effectFileList = AttackEffectsDisplay.getEffectsFromLevel(weaponEffects[i], weaponAttacks[i]);
            } else {
                effectFileList = [0, 0, 0, 0, 0, 0];
            }


            const attackValues = weaponAttacks[i]
            .map((value, j) => (origin === "board" && parseInt(level) === i && j === charge - 1)
                //? `<span><mark>${value}</mark></span>`
                //: `<span>${value}</span>`)
                ? `<span class="marking">${AttackEffectsDisplay.putIconInNumber(value, effectFileList[j])}</span>`
                : `${AttackEffectsDisplay.putIconInNumber(value, effectFileList[j])}`)
            .join(", ");

            // Creacion de cada elemento de la lista
            const attackListLi = this.createListElementInWeapon("card-selected-attack");
            const levelText = `Nivel ${i + 1}: (${attackValues})`;
            if (origin === "board" && (parseInt(level) === i)) {
                console.log("Resaltar nivel", (level + 1));
                attackListLi.innerHTML = `<b>${levelText}</b>`;
            } else {
                attackListLi.innerHTML = `${levelText}`;
            }
            //attackListLi.innerHTML = `Nivel ${i + 1}: (${attackValues})`;
            attackList.appendChild(attackListLi);
        }
        return attackList.outerHTML;
    }
    // Devolver los materiales de un arma en un formato HTML
    // Ahora, en vez de la carta, se recibe solamente la lista de materiales
    static displayWeaponMaterials(weaponMaterials) {
        const materialList = this.createUlElementForWeapon("materials");

        // Lo mismo que el anterior, creacion de cada elemento de la lista, esta vez con un formato distinto
        for (const material of weaponMaterials) {
            //console.log(material);
            // Crea cada elemento de la lista
            const materialListLi = this.createListElementInWeapon("card-selected-material");
            materialListLi.innerHTML = `${material[0]}: ${material[1]}`;
            materialList.appendChild(materialListLi);
        }
        return materialList.outerHTML;
    }

    // Las siguientes funciones son mas internas de las anteriores dos para evitar repetir tanto codigo
    // Un chingo de funciones estoy haciendo...
    // Crea de forma mas flexible un elemento li para las listas que usa la informacion de
    static createListElementInWeapon(customClass) {
        const liElement = document.createElement("li");
        liElement.classList.add("card-selected-information");
        liElement.classList.add("card-selected-list");
        liElement.classList.add(customClass);
        return liElement;
    }
    // Crea lo basico del elemento <ul> base para la lista
    static createUlElementForWeapon(useInList) {
        const ulElement = document.createElement("ul");
        ulElement.id = `card-selected-${useInList}-list`;
        ulElement.classList.add("card-selected-lists");
        return ulElement;
    }
}

// Clase de mostrar los efectos de los ataques
// Bastante similar a la clase anterior, pero se encarga de procesar el tema de los efectos.
// Todavia se esta pensando como se van a hacer ciertas cosas, pero creo que tengo una idea general de como es que se va a hacer.
class AttackEffectsDisplay {
    // Consigue los ataques que tienen algun efecto especial
    static getEffectsFromLevel(weaponEffectList, weaponAttackList) {
        const effectFileList = [];
        for (let i = 0; i < weaponAttackList.length; i++) {
            console.log(this.doesAttackHasEffect(weaponEffectList[i]));
            if (this.doesAttackHasEffect(weaponEffectList[i])) {
                effectFileList.push(this.processEffectInfo(weaponEffectList[i]));
            } else {
                effectFileList.push(0);
            }
        }
        return effectFileList;
    }

    static doesAttackHasEffect(weaponEffect) {
        return weaponEffect !== 0;
    }

    // Este metodo ya asume que recibe un efecto
    static processEffectInfo(weaponEffect) {
        // TODO: Mandar esto a las clases de efectos y quitar este switch case
        // Hacer despues de que los efectos esten funcionando correctamente
        switch (weaponEffect.effect) {
            case "explosive":
                console.log("Explosion");
                console.log(weaponEffect.properties);
                return EffectsInformationDisplay.explosiveEffect(weaponEffect.properties);
                break;
            case "fire":
                console.log("Fuego");
                console.log(weaponEffect.properties);
                return EffectsInformationDisplay.fireEffect(weaponEffect.properties);
                break;
        }
    }

    static putIconInNumber(attackNumber, effectFile) {
        // Regresa el numero de forma normal
        if (effectFile === 0) return `<span class="attack-number-values">${attackNumber}</span>`;
        // Regresa la imagen sin nada asi raro
        if (effectFile.values === null) return `<span class="attack-number-values effect-attack" style="background-image: url('${effectFile.icon}'); background-repeat: no-repeat;">${attackNumber}</span>`;
        // Para el fuego, muestra supscripts y lowscripts
        if (effectFile.values.effect === "fire") {
            return `
            <span class="attack-number-values effect-attack" style="background-image: url('${effectFile.icon}'); background-repeat: no-repeat;">
                ${attackNumber}
                <span class="effect-modifiers">
                    <sup>${effectFile.values.properties.damage}</sup>
                    <sub>${effectFile.values.properties.intensity !== "blue" ? effectFile.values.properties.duration : ""}</sub>
                </span>
            </span>`;
        }

    }
}

// Procesamiento de la informacion del deck
// (separado porque poco a nada tiene que ver con el resto de las demas funciones)
class ProcessDeckInformation {
    // Las funciones de procesamiento de carro, arma y material son bastante similares
    // Se puede hacer el intento, despues de garantizar que funcionen, en fusionarlas para una mayor mantenibilidad

    // Procesa y devuelve un resumen de los carros en el deck
    // Tambien muestra la cantidad de carros en el tablero y que ya fueron destruidos
    static processCarDeck(deck, player) {
        return `
        <h2 id="deck-general-informatio-title" class="card-selected-information">Carros</h2>
        <h3 class="card-selected-information">Carros actuales en el mazo:</h3>
        ${this.getDeckCardsToList(deck)}
        <p class="card-selected-information">Carros en el tablero: ${(5 - deck.length) - (5 - StateGame.geCarsFromPlayer(player))}</p>
        <p class="card-selected-information">Carros destruidos: ${5 - StateGame.getCarsPlayers1(player)}</p>
        `;
    }

    // Procesa y devuelve un resumen de las armas en el deck
    static processWeaponDeck(deck, player) {
        const weaponCount = DeckUtils.countCardsInDeck(deck);

        //console.log(weaponCount);
        return `
        <h2 id="deck-general-informatio-title" class="card-selected-information">Armas</h2>
        <h3 class="card-selected-information">Armas actuales en el mazo:</h3>
        ${this.getObjectCardsToList(weaponCount)}
        `;
    }

    static processMaterialDeck(deck, player) {
        const materialCount = DeckUtils.countMaterialsInDeck(deck);

        const materialInfinityCount = DeckUtils.showMaterialsInDeck(deck);

        console.log(materialInfinityCount);

        return `
        <h2 id="deck-general-informatio-title" class="card-selected-information">Materiales</h2>
        <h3 class="card-selected-information">Materiales actuales en el mazo:</h3>
        ${this.getObjetCardsToListInfinity(materialInfinityCount)}
        `;
    }

    // Podria traer estas cosas mas bien al StandarizedDocCreation.js, ya que las dos funciones son parecidas.
    // Me toca ver, primero confirmar que esto funcione.
    static getDeckCardsToList(deck, ordered = false) {
        if (deck.length <= 0) {
            return `<p class="card-selected-information">¡Ojo que ya no tienes carros en el mazo!</p>`;
        }

        let list = ordered ? "<ol>" : "<ul>";
        //console.log(deck);
        for (const card of deck) {
            list += `<li class="card-selected-information">${card.name}</li>`
            //console.log(card);
            //console.log(card.name);
        }
        return list += ordered ? "</ol>" : "</ul>";
    }
    // No se si fusionar lo anterior con esto... Podria preguntarselo a Claude despues
    // Con "object cards" me refiero a que esta en unos objetos la informacion del conteo de la cartas.
    static getObjectCardsToList(objectCards, ordered = false) {
        if (Object.keys(objectCards).length === 0 && objectCards.constructor === Object) {
            return `<p class="card-selected-information">Todavia no hay cartas de armas en el mazo. Intenta lo mas pronto posible robar algunas armas para asi poder colocarlas en tus carros y empezar a atacar lo mas pronto posible.</p>`;
        }
        const listHTML = ordered ? "<ol>" : "<ul>";
        let list = listHTML;

        for (const [card, count] of Object.entries(objectCards)) {
            //console.log(card, count);
            list += `<li class="card-selected-information">${card}: ${count}</li>`
        }
        return list += ordered ? "</ol>" : "</ul>";
    }

    static getObjetCardsToListInfinity(objectCards, ordered = false) {
        console.log(objectCards);
        if (Object.keys(objectCards).length === 0 && objectCards.constructor === Object) {
            return `<p class="card-selected-information">Todavia no hay cartas de material en el mazo. Saca el tiempo para robar algunas cartas de material de tu mazo para asi poder mejorar tus armas.</p>`;
        }

        const listHTML = ordered ? "<ol>" : "<ul>";
        let list = listHTML;

        for (const [card, object] of Object.entries(objectCards)) {
            console.log(card, object);
            list += `<li class="card-selected-information">${card}: ${object.quantity} ${object.infinity !== 0 ? ("+ " + object.infinity + " &infin;") : ""}</li>`
        }

        return list += ordered ? "</ol>" : "</ul>";
    }
}
