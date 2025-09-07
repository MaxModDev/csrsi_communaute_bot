import { SlashCommand } from "../types";

import {
    CommandInteraction,
    SlashCommandBuilder,
    MessageFlags,
    TextChannel
} from "discord.js";

import { getTicketEmbed } from "../embeds/Ticket/ticketHandler";

export const command: SlashCommand = {
    name: "set-ticket",
    data: new SlashCommandBuilder()
        .setName("set-ticket")
        .setDescription("Configuration du système de ticket"),

    execute: async(interaction: CommandInteraction)=> {

        if (!interaction.memberPermissions?.has("Administrator")) {
            await interaction.reply({content: "Tu ne peux pas utiliser cette commande. Peut-être en entrant dans le staff ?", flags: MessageFlags.Ephemeral})
            return;
        }

        const {embed, row} = getTicketEmbed(interaction.client);

        await (interaction.channel as TextChannel).send({ embeds: [embed], components: [row] });
    }

}