import {SlashCommand} from "../types";
import {
    ChatInputCommandInteraction,
    SlashCommandBuilder,
    ChannelType, MessageFlags, TextChannel, PermissionsBitField, EmbedBuilder
} from "discord.js";

import IDs from "../handlers/identifiantsHandler.json";

export const command: SlashCommand = {
    name: "supprimer-messages",
    data: new SlashCommandBuilder()
        .setName("supprimer-messages")
        .setDescription("Supprime un certain nombre de messages")
        .addChannelOption(option => option
            .setName("salon")
            .setDescription("Le salon dans lequel supprimer les messages")
            .setRequired(true)
            .addChannelTypes(ChannelType.GuildText))
        .addNumberOption(option =>
            option
                .setName("nombre")
                .setDescription("Nombre de messages à supprimer")
                .setRequired(true)
                .setMinValue(1)
                .setMaxValue(100)
        ),

    execute: async(interaction: ChatInputCommandInteraction)=> {

        const numberMsgToDelete = interaction.options.getNumber("nombre", true);

        if (!interaction.memberPermissions?.has(PermissionsBitField.Flags.Administrator)) {
            await interaction.reply({content: "Tu ne peux pas utiliser cette commande. Peut-être en entrant dans le staff ?", flags: MessageFlags.Ephemeral});
            return;
        }

        try {
            const salon = interaction.options.getChannel("salon", true) as TextChannel;
            const messages = await salon.messages.fetch({ limit: numberMsgToDelete });

            if (messages.size === 0) {
                await interaction.reply({ content: "Aucun message à supprimer dans ce salon.", flags: MessageFlags.Ephemeral });
                return;
            }

            await salon.bulkDelete(messages, true);

        } catch(e) {
            await interaction.reply({content: `Une erreur est survenue : ${e}`, flags: MessageFlags.Ephemeral});
            console.error(e);
            return;
        }

        await interaction.reply({
            content: `Les **${numberMsgToDelete}** derniers messages ont été supprimés avec succès.`,
            flags: MessageFlags.Ephemeral
        });

        const administrationLogs = interaction.guild?.channels.cache.get(IDs.channels.logsAdministration) as TextChannel | undefined;

        if (administrationLogs) {
            const embed = new EmbedBuilder()
                .setTitle("💬 Suppression de messages")
                .setDescription(`**${numberMsgToDelete}** messages ont été supprimés par <@${interaction.user.id}> dans le salon <#${interaction.options.getChannel("salon", true)?.id}>.`)
                .setColor("#4d0500");

            await administrationLogs.send({ embeds: [embed] });
        }
    }
}
