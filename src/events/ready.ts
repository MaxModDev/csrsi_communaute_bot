import {BotEvent} from "../types";
import {Events, Client} from "discord.js";

const event: BotEvent = {
    name: Events.ClientReady,
    once: true,
    execute(client: Client) {
        console.log("Le bot est en ligne.")
        console.log("Lancé le : " + new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" }));
    },

}

export default event;