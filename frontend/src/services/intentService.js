export function detectIntent(command){
    const text=command.toLowerCase();
    if (text.includes("overview") || text.includes("all patients") || text.includes("dashboard")) {
        return "overview";
    }
    if(text.includes("admission") || text.includes("waiting patients")){
        return "admission";
    }
    if(text.includes("lab")|| text.includes("test") ){
        return "laboratory";
    }
    if(text.includes("discharge")){
        return "discharge";
    }
    return "overview";
}