/*
    Primer codigo Display en mucho tiempo, y esta se encarga de mostrar correctamente en los ataques respectivos los ataques con efectos
    Todavia estoy pensando un poco como es que lo quiero hacer, pero creo que tengo una idea mas o menos general de como es que lo puedo
    hacer, pero idea general es que muestra un pequeño svg detras del numero que muestra rapidamente el efecto respectivo
    Al menos por ahora, el unico que deberia de usar esta clase es DisplayCardInformation
*/

export class AttackEffectsDisplay {
    doesAttackHasEffect(weaponCard, level, charge) {
        if (weaponCard.effects === null) {
            // Si no tiene efectos, pues no
            return false;
        }
        if (weaponCard.effects[level][charge] === 0) {
            // El ataque respectivo no tiene ataques
            return false;
        }
        console.log(weaponCard.effects[level][charge]);
    }
}