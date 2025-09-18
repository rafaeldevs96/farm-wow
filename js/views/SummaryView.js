export const summaryView = {
  renderPlayerSummary(container, playerData) {
    const {name,faction,race,clase,realm} = playerData
    container.innerHTML = `
        <div class="player-summary-bar">
         <h2> Player</h2>
        <span><strong>Name:</strong> ${name}</span>
        <span><strong>Faction:</strong> ${faction}</span>
        <span><strong>Race:</strong> ${race}</span>
        <span><strong>Class:</strong> ${clase}</span>
        <span><strong>Realm:</strong> ${realm}</span>
      </div>
        `;
  },
};
