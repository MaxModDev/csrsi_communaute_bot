import { SlashCommand } from "../types";

import {
    CommandInteraction,
    SlashCommandBuilder,
    MessageFlags,
    TextChannel, ChatInputCommandInteraction
} from "discord.js";

import { getTutorielArrive } from "../embeds/Tutoriel/tutorielEmbed"
import IDs from "../handlers/identifiantsHandler.json"

export const command: SlashCommand = {
    name: "open-tutoriel",
    data: new SlashCommandBuilder()
        .setName("open-tutoriel")
        .setDescription("Ouverture d'un salon de tutoriel pour un membre spécifique")
        .addUserOption(option => {
            return option
                .setName("membre")
                .setRequired(true)
                .setDescription("Le membre pour qui ouvrir le salon de tutoriel");
        })
        .addBooleanOption(option => {
            return option
                .setName("afficher")
                .setDescription("Ce message doit-il être affiché ?")
                .setRequired(false);
        }),

    execute: async(interaction: ChatInputCommandInteraction)=> {

        if (!interaction.memberPermissions?.has("Administrator")) {
            await interaction.reply({content: "Tu ne peux pas utiliser cette commande. Peut-être en entrant dans le staff ?", flags: MessageFlags.Ephemeral})
            return;
        }

        await interaction.guild.channels.create({
            name: `🏅・${interaction.options.getUser("membre", true).username}`,
            permissionOverwrites: [
                {
                    id: interaction.options.getUser("membre", true).id,
                    allow: ["ViewChannel", "SendMessages"],
                },
                {
                    id: interaction.guild.roles.everyone.id,
                    deny: ["ViewChannel"],
                }
            ],
            parent: IDs.categories.tutoriel,
            type: 0
        }).then(async (channel) => {
            const { embeds, components } = getTutorielArrive(interaction.options.getUser("membre", true).id);
            await (channel as TextChannel).send({ content: `<@${interaction.options.getUser("membre", true).id}>`, embeds, components });

            if (interaction.options.getBoolean("afficher")) {
                await interaction.reply({ content: `Le salon de tutoriel pour <@${interaction.options.getUser("membre", true).id}> a bien été créé : <#${channel.id}>`});
                return;
            } else {
                await interaction.reply({ content: `Le salon de tutoriel pour <@${interaction.options.getUser("membre", true).id}> a bien été créé : <#${channel.id}>`, flags: MessageFlags.Ephemeral });
                return;
            }
        })
    }

}