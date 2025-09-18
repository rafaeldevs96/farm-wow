export const UserModel = {
    saveName(name){
        localStorage.setItem("namePlayer",name);
    },

    getName(){
        return localStorage.getItem("namePlayer");
    },

    hasName(){
        return !!localStorage.getItem("namePlayer")
    },
    removeName(){
        localStorage.removeItem("namePlayer")
    }
}