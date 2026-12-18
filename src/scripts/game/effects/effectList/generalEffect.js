/*
    Para el funcionamiento correcto de los efectos, es necesario una pseudo interfaz que se encarge de los posibles
    metodos que tengan los efectos. Por ahora solo sera ejecutar.
*/

export class GeneralEffect {
    // Ejecuta el efecto
    executeEffect(carSquareInst, baseDamage) {
        throw new Error(`${this.constructor.name} debe implementar executeEffect()`);
    }
}