export const userView = {
    renderWelcomeForm(container,onSubmit){
        container.innerHTML = `
        <div class="form-wrapper">
        <h1>Welcome Farmes of Azeroth</h1>
        <input type="text" id="nameInput" placeHolder="Add your name.." />
        <button id="btnSubmit">Enter</button>
        </div>
        
        `;

        const input = document.getElementById("nameInput");
        const button = document.getElementById("btnSubmit");

        button.addEventListener("click",()=>{
            const name = input.value.trim();
            if(name){
                onSubmit(name)
            }
        })
    },

    renderGreeting(container,name,onChangeUser,onContinue){
        container.innerHTML = `
        <div class="form-wrapper">
        <h1>Welcomer Farmer ${name}</h1>
        <button id="btnContinue">Continue</button>
        <button id="btnChange">Change User</button>
        </div>
        `;

        const btnChange = document.getElementById("btnChange")
        const btnContinue = document.getElementById("btnContinue")

        btnContinue.addEventListener("click",()=>{
            if(onContinue) onContinue()

        })
        btnChange.addEventListener("click",()=>{
            onChangeUser();
        })
    },

   

     

 }