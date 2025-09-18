export const characterView = {
     renderCharacterForm(container,name,onSubmit){
        const factionRaces = {
            Horde: ["Orco", "Trol", "Tauren", "No-muerto", "Elfo de sangre", "Goblin","Panda"],
            Alliance: ["Humano", "Enano", "Elfo nocturno", "Gnomo", "Draenei", "Worgen","Panda"]
        };

        const factionData = {
            Horde: {
                Orco: ["Guerrero", "Cazador", "Pícaro", "Chamán", "Brujo", "Mago", "Monje"],
                Trol: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Chamán", "Mago", "Druida", "Monje"],
                Tauren: ["Guerrero", "Cazador", "Chamán", "Druida", "Paladín", "Monje"],
                "No-muerto": ["Guerrero", "Pícaro", "Sacerdote", "Mago", "Brujo", "Monje"],
                "Elfo de sangre": ["Paladín", "Cazador", "Pícaro", "Sacerdote", "Mago", "Brujo", "Monje"],
                Goblin: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Mago", "Brujo"],
                Panda: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Chamán", "Mago", "Monje"]
            },
            Alliance: {
                Humano: ["Guerrero", "Pícaro", "Sacerdote", "Paladín", "Mago", "Brujo", "Monje"],
                Enano: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Paladín", "Chamán", "Monje"],
                "Elfo nocturno": ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Druida", "Monje"],
                Gnomo: ["Guerrero", "Pícaro", "Sacerdote", "Mago", "Brujo", "Monje"],
                Draenei: ["Guerrero", "Cazador", "Sacerdote", "Paladín", "Chamán", "Monje"],
                Worgen: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Mago", "Druida", "Monje"],
                Panda: ["Guerrero", "Cazador", "Pícaro", "Sacerdote", "Chamán", "Mago", "Monje"]
            }
            };

            /* render Base */
        renderFormLayout(container,name); 

            /* Referencias del Dom */
        const form = document.getElementById("characterForm");
        const factionSelect=document.getElementById("factionSelect");
        const raceContainer=document.getElementById("raceContainer");
        const classContainer=document.getElementById("classContainer");

            /* Listeners */
        factionSelect.addEventListener("change",handleFactionChange);
        form.addEventListener("submit",handleFormSubmit);

            /* Funciones internas */
        
        function renderFormLayout(container,name){
            container.innerHTML = `
        <div class="form-wrapper">
          <h2>Inform about your Character</h2>
          <form id="characterForm">
            <label>Name:</label>
            <input type="text" value="${name}" disabled>

            <label>Faction:</label>
            <select id="factionSelect">
              <option value="">Selecciona...</option>
              <option value="Alliance">Alliance</option>
              <option value="Horde">Horde</option>
            </select>

            <div id="raceContainer"></div>
            <div id="classContainer"></div>

            <label for="realmInput">Realm:</label>
            <input type="text" id="realmInput" placeholder="Enter your realm name..">

            <button type="submit">Ingresar</button>
          </form>
        </div>
      `;
    }
       function handleFactionChange(){
        const selectedFaction = factionSelect.value;
        raceContainer.innerHTML="";
        classContainer.innerHTML="";

        if(!factionRaces[selectedFaction]) return;

        const raceSelectHtml= createSelect(
            "Race",
            "raceSelect",
            factionRaces[selectedFaction]
        );

        raceContainer.innerHTML=raceSelectHtml;

        const raceSelect = document.getElementById("raceSelect");
        

        raceSelect.addEventListener("change",()=>{
            handleRaceChange(selectedFaction,raceSelect.value)
        })

       
       }

       function handleRaceChange(faction, race) {
      classContainer.innerHTML = "";

      if (!factionData[faction] || !factionData[faction][race]) return;

      const classSelectHTML = createSelect(
        "Class",
        "classSelect",
        factionData[faction][race]
      );

      classContainer.innerHTML = classSelectHTML;
    }

    function handleFormSubmit(e) {
      e.preventDefault();

      const faction = factionSelect.value;
      const race = document.getElementById("raceSelect")?.value || "";
      const clase = document.getElementById("classSelect")?.value || "";
      const realm = document.getElementById("realmInput")?.value.trim() || "";

      if (!faction || !race || !clase || !realm) {
        alert("Please, complete all the fields.");
        return;
      }

      onSubmit({ name, faction, race, clase, realm });
    }


     function createSelect(label, id, options) {
      return `
        <label for="${id}">${label}:</label>
        <select id="${id}" name="${id}">
          <option value="">Selecciona tu ${label.toLowerCase()}...</option>
          ${options.map(opt => `<option value="${opt}">${opt}</option>`).join("")}
        </select>
      `;
    }
        
    }    

}