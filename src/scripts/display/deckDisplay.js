import { DisplayCardInformation } from "./displayCardInformation.js";
import { StandarizedDocCreation } from "./standardDoc/standarizedDocCreation.js";
import { DeckDefaultIconsDir } from "../models/constants/deckDefaultIconsDir.js";
import { CarCard } from "../models/cards/cars/CarCard.js";
import { BoardClick } from "../board/boardActions.js";
import { PlayerActions } from "../players/playerActions.js";
import { StateGame } from "../game/stateGame.js";
import { LoadConfig } from "../game/loadConfig.js";
import { CardSelection } from "../game/cardSelection.js";

// Script de mostrar las cartas en el deck.

// Funcion de lo que hace cuando se hace click en una carta (temporal para pruebas)
const clickOnDeckCard = (divInformation, card, cardId, cardElement) => {
    //console.log(`Clicked on ${card.name}`)
    //const carSquares = document.getElementsByClassName("card-board-car");
    //const player = document.getElementById("deck").dataset.player;
    //BoardClick.showValidCarSquares(player, carSquares);
    BoardClick.removeAllSelectors();

    CardSelection.set(card);
    console.log(CardSelection.get());

    document.querySelector(".deck-card-selected")?.classList.remove("deck-card-selected");
    cardElement.classList.add("deck-card-selected");

    DisplayCardInformation.displayInformationOnDeck(divInformation, card, cardId);
}

// Case de mostrar las cartas en el Display y todo lo que hace
export class DisplayCardsInDeck {
    // Mostrar la carta en el deck, y le agrega funcionalidad
    static displayCardOnDeck(divDeck, card, divInformation) {
        let quantityCardsInDeck = document.querySelectorAll(".deck-card").length;

        // Crea un div de la carta, con su respectiva imagen
        const divCardInDeck = StandarizedDocCreation.elementCreator(
            {
                "element": "div",
                "id": `deck-card-${quantityCardsInDeck}`,
                "classes": ["deck-card"]
            }
        )
        divCardInDeck.appendChild(StandarizedDocCreation.customElementCreator(
            {
                "element": "img",
                "src": card.image,
                "alt": `card-${quantityCardsInDeck}`
            }
        ));
        divCardInDeck.addEventListener("click", (event) => {clickOnDeckCard(divInformation, card, divCardInDeck.id, event.currentTarget)});

        // La agrega al mazo.
        divDeck.appendChild(divCardInDeck);
    }

    // Muestra todas las cartas de un arreglo de cartas
    static showDeckOfCards(divDeck, cards, divInformation) {
        if (cards.length !== 0) {
            for (const card of cards) {
                DisplayCardsInDeck.displayCardOnDeck(divDeck, card, divInformation);
            }
        } else {
            // Esto tendra que avisarle al usuario en pantalla, pero eso vendra despues
            console.log("No existen cartas en este mazo!");
            this.showNonExistenCardsInDeck(divDeck);
        }
    }

    // Aviso al usuario que no existen cartas en un mazo establecido
    static showNonExistenCardsInDeck(divDeck) {
        divDeck.innerHTML = `
        <div>
            <h2 class="deck-additional-information">No existen cartas para este mazo!</h2>
        </div>
        `
    }

    static changeDeck(deckIconImage, decksDefaultIcons, decks, divDeck, cardInformation) {
        // Consigue el index actual del deck que se esta actualmente
        const decksTypeList = Object.keys(decksDefaultIcons);
        console.log(deckIconImage.dataset.deck);
        let deckTypeIndex = decksTypeList.indexOf(deckIconImage.dataset.deck);

        // Si el index del tipo del deck llega a la longitud maxima permitida, le da vuelta
        console.log(deckTypeIndex);
        if (deckTypeIndex === decksTypeList.length - 1) {
            deckTypeIndex = 0;
        } else {
            ++deckTypeIndex;
        }
        console.log(deckTypeIndex);

        // Reinicia el deck de cartas
        divDeck.innerHTML = "";
        // Muestra el deck resultante
        // Uso mucho esto, y es mucho mas sencillo de entender que "decksTypeList[deckTypeIndex]"
        const newDeck = decksTypeList[deckTypeIndex];
        //console.log(newDeck);
        this.showDeckOfCards(divDeck, decks[newDeck], cardInformation);
        // Cambia la informacion en el icono
        deckIconImage.dataset.deck = newDeck;
        console.log(decksDefaultIcons[newDeck]);
        deckIconImage.setAttribute("src", decksDefaultIcons[newDeck]);
    }

    // Nuevo metodo totalmente refractorizado de cambiar el deck
    static changeDeckPlayer(deckIconImage, player, divDeck, cardInformation) {
        // El primer pedazo es identico al proceso anterior, que estara marcado por lo siguiente:
        // - inicio -
        // Consigue el index actual del deck
        const keys = Object.keys(DeckDefaultIconsDir.getDeckIcons());
        const decksTypeList = LoadConfig.loadWeaponsUpgradeEnabled() ? keys : keys.filter(deck => deck !== "materials");

        let deckTypeIndex = decksTypeList.indexOf(deckIconImage.dataset.deck);

        if (deckTypeIndex === decksTypeList.length - 1) {
            deckTypeIndex = 0;
        } else {
            ++deckTypeIndex;
        }
        //console.log(deckTypeIndex);

        //const newDeck = decksTypeList[deckTypeIndex];
        // - fin -
        // Aqui es en donde va a cambiar la cosa que con el anterior
        // Resulta que con el anterior recibia el deck en si. Aqui solo se recibe el jugador,
        // y aqui mismo se consigue el deck que se quiere conseguir
        const newDeck = decksTypeList[deckTypeIndex];
        this.changeSpecificDeck(divDeck, deckIconImage, cardInformation, player, newDeck);
    }

    // Cambia el deck a uno en especifico, no necesariamente al siguiente
    // (igualmente yo creeria que se puede juntar con el final de lo anterior)
    static changeSpecificDeck(divDeck, deckIcon, cardInformation, player, deck) {
        divDeck.innerHTML = "";
        if (player !== StateGame.getCurrentPlayer()) console.trace("Mazo de otro jugador:", player);
        this.showDeckOfCards(divDeck, PlayerActions.getDeckFromPlayer(player, deck), cardInformation);
        deckIcon.dataset.deck = deck;
        deckIcon.setAttribute("src", DeckDefaultIconsDir.getDeckIcons()[deck]);
    }

    // Actualiza el deck actual
    // (una funcion que debi haber hecho hace mucho tiempo...)
    static refreshDeckDisplay(player, cardType) {
        const currentDeck = document.getElementById("deck-icon-current").dataset.deck;

        if (currentDeck === cardType) {
            const deckCards = document.getElementById("deck-cards");
            const cardInformation = document.getElementById("card-selected-information");
            deckCards.innerHTML = "";
            DisplayCardsInDeck.showDeckOfCards(deckCards, PlayerActions.getDeckFromPlayer(player, cardType), cardInformation);
        }
    }
}
