/*
    Primer codigo Display en mucho tiempo, y esta se encarga de mostrar visualmente los efectos en la lista de ataques
    Se junta con AttackEffectsDisplay, una clase de uso exclusivo de displayCardInformation.js. Este esta separado para no inflar tanto
    esa clase (junto con displayCardInformation.js) y tener un poco mas organizado ciertos temas
*/

export class EffectsInformationDisplay {
    // Recibe el .properties
    static explosiveEffect(effect) {
        let direction;
        if (effect.size === "small") {
            switch (effect.priority) {
                case ("right"):
                    direction = "der";
                    break
                case ("left"):
                    direction = "izq";
                    break;
            }
        } else {
            direction = "amb";
        }
        const splash = effect.splash * 100;
        const svgFile = `src/images/effects_icons/explosive/${direction}-${splash}.svg`;
        console.log(svgFile);
        return { icon: svgFile, values: null };
    }

    static fireEffect(effect) {
        console.log(effect);
        const svgFile = `src/images/effects_icons/fire/fire-${effect.intensity}.svg`;
        return { icon: svgFile, values: { effect: "fire", properties: effect } };
    }
}
