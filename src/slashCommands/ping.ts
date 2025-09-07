import {SlashCommand} from "../types";
import {CommandInteraction, EmbedBuilder, Interaction, SlashCommandBuilder} from "discord.js";

export const command: SlashCommand = {
    name: "ping",
    data: new SlashCommandBuilder()
        .setName("ping")
        .setDescription("Pong !"),
    execute: async(interaction: CommandInteraction)=> {

        await interaction.reply({

            embeds: [
                new EmbedBuilder()
                    .setAuthor({name: "Bydev"})
                    .setDescription(`Pong ! 
 Le ping du bot est de : ${interaction.client.ws.ping}`)
                    .setColor("#ff8e4d")
            ]
        })
    }
}