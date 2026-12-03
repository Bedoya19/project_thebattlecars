/*
    Algunas clases de carros tendran algunas propiedades especiales con lo que pueden hacer con un poder
    Aqui estara todo lo almacenado a ello
*/

export class ActionWindow {
    static #window = null;
    static #amountOfActions = 0;
    static #removeActions = false;

    // Define lo que puede hacer
    static openActionWindow(carSquareInst) {
        if (carSquareInst.card.entryActions !== null) {
            this.#window = {
                owner: carSquareInst,
                actions: carSquareInst.card.entryActions
            };
            this.#amountOfActions = carSquareInst.card.amountForActionWindow;
            this.#removeActions = carSquareInst.card.needsToRemoveAllowedActions
        }
    }

    // Cierra lo que puede hacer
    static closeActionWindow() {
        this.#window = null;
        this.#amountOfActions = 0;
        this.#removeActions = false;
    }

    static reduceActions() {
        if (this.isActionsPermitted()) {
            this.#amountOfActions--;
            if (this.#amountOfActions === 0) {
                this.closeActionWindow();
            }
        }
    }

    static isActionsPermitted() {
        return this.#amountOfActions > 0;
    }

    // Revisa si la accion que va a hacer esta permitida
    static isActionAllowed(action, carSquareInst = null) {
        // Si la carta no tiene este tipo de cosas, no se complica y acaba con la funcion
        if (this.#window === null) return true;

        // Revisa que no se le haya acabado la cantidad de acciones permitidas
        if (!this.isActionsPermitted()) return true;

        // Sino, revisa que realmente lo que tenga guardado si es permitido
        if (carSquareInst === this.#window.owner) {
            if (this.#window.actions.includes(action)) {
                return true;
            } else {
                return false;
            }
        }
        // Si llega hasta este punto, supongo que seria false (por seguridad)
        return false;
    }

    // Elimina alguna de las acciones permitidas (esto es para evitar que se hagan cosas ilegales, como poner dos armas en un todoterreno)
    static removeActionsAllowed(action) {
        if (this.#window === null || !this.#removeActions) return;

        const newActions = this.#window.actions.filter(allowedAction => allowedAction !== action);
        this.#window.actions = newActions;
    }

    static isActionFree(action, carSquareInst) {
        // Si no hay nada en el window
        if (this.#window === null) return false;

        // Si la accion esta en el las acciones
        if (!this.#window.actions.includes(action)) return false;

        // Si es el mismo carSquare
        if (this.#window.owner !== carSquareInst) return false;

        // Si las se cumplen, la accion es gratis
        return true;
    }
}