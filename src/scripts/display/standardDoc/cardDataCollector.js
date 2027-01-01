/*
    Esta clase recibe los datos importantes de las cartas de carros, y devuelve un objeto
    personalizado para cada clase de carro
*/

export class CardDataCollector {
    // Los objetos se van a ver mas o menos asi:
    // - title: Titulo de la clase del carro (todavia no se si mostrarlo)
    // - mainStats: Los valores principales exclusivos de la clase
    // - effectOn: Lo que dice para presentar los valores de los efectos encendidos
    // - buffs: Los valores cuando el efecto esta encendido
    // identificators: Las ids que se van a mostrar en el HTML
    // Pueden (y es muy probable que) vayan a ver mas datos en el objeto, pero esta clase no se encarga de procesar eso.
    // Todo esto es temas visuales, NO afectan el comportamiento de la carta

    // El objeto para un carro clase normal
    static normalCarCollector(card) {
        return {
            title: "Carro de gasolina",
            mainStats: [
                { stat: "Capacidad de nitro",  value: card.nitro[0], id: "nitro-quantity" },
                { stat: "Duracion de nitro", value: card.nitro[1], id: "nitro-duration" }
            ],
            effectOn: "Cuando nitro activo",
            buffs: [
                { stat: "Resistencia", value: card.nitroBuff[0] },
                { stat: "Ataque", value: `+${card.nitroBuff[1]}` }
            ], 
            identificators: {
                mainId: "car-selected-nitro",
                mainStatsId: "car-selected-nitro-amount",
                statsBuff: "car-selected-nitro-buff"
            }
        }
    }

    // El objeto para un carro clase electrico
    static electricCarCollector(card) {
        return {
            title: "Carro electrico",
            mainStats: [
                { stat: "Tiempo para impulso", value: card.electricBoost[0], id: "electric-boost-time" },
                { stat: "Duracion del impulso", value: card.electricBoost[1], id: "electric-boost-duration" }
            ],
            effectOn: "Cuando el impulso esta activo",
            buffs: [
                { stat: "Resistencia", value: card.electricBoostBuff[0] },
                { stat: "Ataque", value: card.electricBoostBuff[1] }
            ],
            identificators: {
                mainId: "car-selected-electric-boost",
                mainStatsId: "car-selected-boost-amount",
                statsBuff: "car-selected-electric-boost-buff"
            }
        }
    }

    // El objeto para una clase moto
    static motorcycleCollector(card) {
        return {
            title: "Moto",
            mainStats: [
                { stat: "Capacidad de nitro", value: card.nitro, id: "perma-nitro-quantity" }
            ],
            effectOn: "Cuando el nitro se activa (permanente)",
            buffs: [
                { stat: "Resistencia", value: card.nitroBuff[0] },
                { stat: "Ataque", value: card.nitroBuff[1] }
            ],
            identificators: {
                mainId: "car-selected-perma-nitro",
                mainStatsId: "car-selected-perma-nitro-amount",
                statsBuff: "car-selected-perma-nitro-buff"
            }
        }
    }

    // El objeto para un carro clase todoterreno
    static offroadCarCollector(card) {
        const data = CardDataCollector.normalCarCollector(card);
        data.mainStats.push({ stat: "Reposo", value: card.carRepose });
        data.identificators = {
            mainId: "car-selected-offroad-nitro",
            mainStatsId: "car-selected-offroad-nitro-amount",
            statsBuff: "car-selected-offroad-nitro-buff"
        }
        return data;
    }
}