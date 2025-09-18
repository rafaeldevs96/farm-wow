export const calculatorFarm = {

    renderCalculator(container){

        container.innerHTML=`
       <div class="calculator-wrapper">
        <h2>Farm Calculator</h2>
        <form id="calculatorForm">
          <label for="hoursInput">Hours of game:</label>
          <input type="number" id="hoursInput" placeholder="Enter hours..." min="0" />

          <label for="goldInput">Gold per hour:</label>
          <input type="number" id="goldInput" placeholder="Gold/hour..." min="0" />

          <label for="priceInput">Gold price (per unit):</label>
          <input type="number" id="priceInput" placeholder="Gold price..." step="0.01" min="0" />

          <button id="calculateBtn" type="submit">Calculate</button>
        </form>
        <div id="calcResult" class="result-output"></div>
      </div>
        
        `
          ;

          const form = document.getElementById("calculatorForm");
          const resultDiv = document.getElementById("calcResult");


          form.addEventListener("submit",(e)=>{

              e.preventDefault()
            const hours = parseFloat(document.getElementById("hoursInput").value);
            const goldPerHour = parseFloat(document.getElementById("goldInput").value);
            const pricePerGold = parseFloat(document.getElementById("priceInput").value);

            if(isNaN(hours)|| isNaN(goldPerHour)|| isNaN(pricePerGold)){
              resultDiv.innerHTML = `<p style="color: orange;">Please fill in all fields correctly.</p>`
            }

           const totalGold = hours * goldPerHour;
           const totalValue = (totalGold / 1000) * pricePerGold;

            resultDiv.innerHTML=`
            <h3>Result</h3>
            <p>⏱️ Hours played: <strong>${hours}</strong></p>
            <p>🪙 Gold/hour: <strong>${goldPerHour}</strong></p>
            <p>💰 Gold price: <strong>${pricePerGold}</strong></p>
            <hr>
            <p>🏆 Total gold: <strong>${totalGold}</strong></p>
            <p>💸 Value: <strong>${totalValue.toFixed(2)}$</strong></p>
                `

          })
    }

    
}