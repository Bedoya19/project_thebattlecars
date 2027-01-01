/*
    Tenemos un dilema: Toca implementar el fuego, que dura varios turnos y hace cosas variadas
    Tambien toca tener en cuenta los efectos de poderes que se aproximan. Toca tener en cuenta las dos cosas al mismo tiempo
    ¿Que fue lo que pense? En las propiedades de persistencia
    La persistencia le inyecta unos objetos a las casillas de los carros. A cada principio de turno, una funcion ira casilla por casilla a ejecutar los objetos de persistencias y que hagan sus respectivas acciones.
    Estos objetos pueden autodestruirse, o mas bien pueden mandar un mensaje al que ejecuta las persistencias que las eliminen.
    Esta solucion hara muchos poderes significativamente mas facil, pero aun no resuelve ciertos temas con cambios persistences no destructivos a las propiedades mismas de los carros, tipo modificar su ataque. Espero que esto sea unas fundaciones para ello, pero toca tener en cuenta eso.
*/

export class Persistence {
    // Dos atributos importantes:
    // - Nombre de la persistencia. Una manera de diferenciar persistencias (que en ejecuciones pueden ser similares) Esto es si se necesita saber que persistencia es en cualquier momento
    // - isExpired: Si la persistencia dicha ya expiro. Todas las expiradas son eliminadas despues por parte del manager
    #persistenceName;
    #isExpired;

    constructor(persistenceName) {
        this.#persistenceName = persistenceName;
        this.#isExpired = false;
    }

    // El que ejecuta la persistencia
    executePersistence() {
        throw new Error(`${this.constructor.name} debe implementar executePersistence()`);
    }

    // Getters necesarios
    get isExpired() { return this.#isExpired; }
    get persistenceName() { return this.#persistenceName; }

    expirePersistence() {
        this.#isExpired = true;
    }
}
