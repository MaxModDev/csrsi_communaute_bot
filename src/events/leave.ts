import {BotEvent} from "../types";
import {Events, Client, Interaction, GuildMember, CategoryChannel} from "discord.js";

import IDs from "../handlers/identifiantsHandler.json"
import * as tutorielHandler from "../handlers/Tutoriel/tutorielHandler"

const tutorielChannelsOpened = tutorielHandler.loadData()

const event: BotEvent = {
    name: Events.GuildMemberRemove,
    async execute(member: GuildMember) {
        const username = member.user.username;

        const tutorielCategorieID = IDs.categories.tutoriel;
        const tutorielCategorieInstance = member.guild.channels.cache.get(tutorielCategorieID) as CategoryChannel;

        tutorielCategorieInstance.children.cache.forEach(salon => {
            if (salon.name === `🏅・${username}`) {
                tutorielChannelsOpened.delete(salon.id)
                tutorielHandler.saveData(tutorielChannelsOpened)
                salon.delete("Le membre a quitté le serveur")
                    .then(() => {
                        console.log("Salon supprimé : " + salon.name);
                    })
                    .catch(console.error);
            }
        });


    }
}

export default event;