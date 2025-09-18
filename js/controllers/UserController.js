import { UserModel } from "../models/UserModel.js";
import { userView } from "../views/UserView.js";
import { transition } from "../utils/transitions.js";
import { characterView } from "../views/CharacterView.js";
import { summaryView } from "../views/SummaryView.js";
import { calculatorFarm } from "../views/CalculatorView.js";

export const userController = {
  init(container) {
    if (UserModel.hasName()) {
      const name = UserModel.getName();

      transition(container, () => {
        userView.renderGreeting(
          container,
          name,
          () => {
            UserModel.removeName();
            userController.init(container);
          },
          () => {
            transition(container, () => {
              characterView.renderCharacterForm(container, name, (data) => {
                transition(container, () => {
                  container.innerHTML = `
                  <div id="mainLayout" >
                <div id="playerSummary"></div>
                  <div id="calculator"></div>
                   </div>
                  `;

                  const summaryContainer = document.getElementById("playerSummary");
                  const calculatorContainer = document.getElementById("calculator");

                  summaryView.renderPlayerSummary(summaryContainer,data)
                  calculatorFarm.renderCalculator(calculatorContainer)

                });
              });
            });
          }
        );
      });
    } else {
      transition(container, () => {
        userView.renderWelcomeForm(container, (nameEntered) => {
          UserModel.saveName(nameEntered);
          userController.init(container);
        });
      });
    }
  },
};
