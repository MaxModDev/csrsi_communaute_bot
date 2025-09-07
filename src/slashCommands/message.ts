import {SlashCommand} from "../types";
import {ChatInputCommandInteraction, CommandInteraction, SlashCommandBuilder} from "discord.js";

export const command: SlashCommand = {
    name: "say",
    data: new SlashCommandBuilder()
        .setName("say")
        .setDescription("Envoie un message")
        .addStringOption(option => option
            .setName("message")
            .setDescription("Le message à envoyer")
            .setRequired(true)
        ),

    execute: async(interaction: ChatInputCommandInteraction) => {
        const message = interaction.options.getString("message", true);

        await interaction.deferReply({ ephemeral: true });

        if (!interaction.channel) {
            await interaction.editReply("❌ Channel introuvable.");
            return;
        }

            await interaction.channel.send({ content: message });


            await interaction.deleteReply();

    }
}