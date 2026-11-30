/*
    Estrategia del comportamiento del nitro dependiendo del tipo del carro
    Parecido a ChargerProvider, es una pseudo interfaz para los distintos comportamientos de nitro de los carros
*/

export class NitroBehaviour {
    constructor() {
        if (new.target === NitroBehaviour) {
            throw new Error("NitroBehaviour es abstracta, no se instancia");
        }
    }

    // Si se activa de forma manual. Si esto es falso, el boton de activar nitro simplemente no va a aparecer
    get isManual() {
        throw new Error(`${this.constructor.name} debe implementar isManual`);
    }

    // Cuanto nitro del jugador cuesta activarlo. Si no es manual, deberia de ser 0
    get cost() {
        throw new Error(`${this.constructor.name} debe implementar cost`);
    }

    // Activa el nitro del carro
    activate() {
        throw new Error(`${this.constructor.name} debe implementar activate()`);
    }

    // Lo que pasa con el nitro cuando pasa el turno (reducir duracion, recargar, etc.)
    onTurnPassed() {
        throw new Error(`${this.constructor.name} debe implementar onTurnPassed()`);
    }

    // Si el nitro esta activo en este momento
    isActive() {
        throw new Error(`${this.constructor.name} debe implementar isActive()`);
    }
}