import { BoardClick } from "../board/boardActions.js";
import { getCarSquareInst } from "../board/boardData/boardManager.js";
import { ActionWindowDisplay } from "../display/ActionWindowDisplay.js";
import { DisplayCardInformation } from "../display/displayCardInformation.js";
import { GameNotesDisplay } from "../display/gameNotesDisplay.js";
import { GameValuesDisplay } from "../display/gameValuesDisplay.js";
import { StandarizedDocCreation } from "../display/standardDoc/standarizedDocCreation.js";
import { ActionWindow } from "../game/actionWindow.js";
import { LoadConfig } from "../game/loadConfig.js";
import { StateGame } from "../game/stateGame.js";
import { DeckUtils } from "../players/DeckUtils.js";
import { Player } from "../players/Player.js";
import { PlayerActions } from "../players/playerActions.js";
import { CheckWeaponUpgrades } from "./checkWeaponUpgrades.js";

/*
    Esta clase se dedicara a trabajarle a los temas de la mejora de las armas
    Ella misma creara el boton para la mejora de las armas, saca el deck de materiales, y mejora el arma.
*/
export class WeaponUpgrade {
    // Crea el boton para mejorar el arma
    // Es similar al de crear el boton de ataque... Podemos pensar despues fusionar las dos
    static createUpgradeButton(player, zoneNumber, squareNumber, weaponSquare, weaponSquareInst) {
        const currentPlayer = StateGame.getCurrentPlayer();
        if ((currentPlayer === player) && (LoadConfig.loadWeaponsUpgradeEnabled())) {
            const button = StandarizedDocCreation.customElementCreator(
                {
                    "element": "button",
                    "id": `upgrade-${zoneNumber}-${squareNumber}`,
                    "class": "upgrade-button button-weapon"
                }
            );
            // Cuando se confirma que el boton funciona, hacemos lo mismo que en el de nitro que si no esta disponible, simplemente no se activa el boton.
            button.innerText = "Mejorar";
            button.addEventListener("click", () => { this.upgradeWeapon(weaponSquare, player, weaponSquareInst) })


            // Deshabilita el boton si no tiene el suficiente material
            button.disabled = weaponSquareInst.isMaxLevel || !CheckWeaponUpgrades.hasEnoughMaterials(player, weaponSquareInst);;

            return button;
        } else {
            return document.createElement("div");
        }
    }

    // Mejora el arma (si se puede)
    static upgradeWeapon(weaponSquare, player, weaponSquareInst) {
        //console.log(PlayerActions.getPowerFromPlayer(player));
        const action = "upgradeWeapon";
        if (!ActionWindow.isActionAllowed("upgradeWeapon")) return;
        if (!PlayerActions.spendPower(player)) return;

        // Esto toca ponerlo en algun metodo tarde o temprano
        ActionWindow.removeActionsAllowed(action);
        ActionWindow.reduceActions();
        ActionWindowDisplay.sync();
        //if (PlayerActions.getPowerFromPlayer(player) > 0) {
        const canUpgrade = CheckWeaponUpgrades.hasEnoughMaterials(player, weaponSquareInst);

        //console.log(canUpgrade, !weaponSquareInst.isMaxLevel);
        if (canUpgrade && !weaponSquareInst.isMaxLevel) {
            console.log("Se puede mejorar!");
            const materialDeck = PlayerActions.getDeckFromPlayer(player, "materials");
            const necesaryMaterials = CheckWeaponUpgrades.convertMaterialArrayToObject(weaponSquareInst.materials);
            //console.log(DeckUtils.orderMaterialsByQuantity(materialDeck));
            //const attacksLevels = weaponSquare.dataset.attacks).length;
            // Convertimos explícitamente a número para evitar coerciones raras en la comparación
            //const currentLevel = Number(weaponSquare.dataset.level);

            const increasedLevel = weaponSquareInst.increaseLevel();
            if (increasedLevel) {
            //    console.log("Se va a mejorar!");
                // Asignamos el nuevo valor a la propiedad, JS lo convierte a string automáticamente
                //weaponSquare.dataset.level = currentLevel + 1;

                // Genera la nota de que se mejoro la arma
                // Que la mejora de las armas es un trabajo relativamente sencillo, esta funcion tienen que sacar muchas cosas
                // de otros lugares, entonces lo voy a poner en varios enters para una mayor facilidad
                GameNotesDisplay.addWeaponUpgrade(
                    player,
                    weaponSquareInst.name,
                    (parseInt(weaponSquareInst.level) + 1),
                    getCarSquareInst(weaponSquareInst.player, weaponSquareInst.zone - 1).name
                );

                // Se recarga de energia el arma en el proceso
                //if (LoadConfig.loadReloadEnergyToMax()) {
                //    // Lleva la energia al maximo
                //    if (weaponSquareInst.energy <= weaponSquare.dataset.maxEnergy) {
                //        console.log("Recargar energia...");
                //        weaponSquare.dataset.energy = weaponSquare.dataset.maxEnergy;
                //    }
                //} else {
                    // Suma la energia maxima, sin importar que
                //    weaponSquare.dataset.energy = parseInt(weaponSquare.dataset.energy) + parseInt(weaponSquare.dataset.maxEnergy);
                //}
                //
                // Recarga la energia del arma
                weaponSquareInst.reloadEnergy(LoadConfig.loadReloadEnergyToMax());

                this.applyUpgradeCost(player, materialDeck, necesaryMaterials);

                const cardInformation = document.getElementById("card-selected-information");
                DisplayCardInformation.displayWeaponCardInformationBoard(cardInformation, weaponSquare, weaponSquareInst);
            }
        }
        //} else {
        //    console.log("No hay poder suficiente!");
        //    console.log(PlayerActions.getPowerFromPlayer(player));
        //}
    }

    static applyUpgradeCost(player, deck, upgradeRequirements) {
        for (const [material, needed] of Object.entries(upgradeRequirements)) {
            PlayerActions.removeMaterialsForUpgrade(player, deck, material, needed);
        }
    }
}
