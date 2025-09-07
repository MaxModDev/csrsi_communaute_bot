import { Client, EmbedBuilder, TextChannel } from "discord.js";

import IDs from "../../handlers/identifiantsHandler.json";

export function getLogsTutorielChoixNiveau(client: Client, id: string, niveau: string): void {
    const channel = client.channels.cache.get(IDs.channels.logsTutoriel) as TextChannel | undefined;

    if (channel) {
        const embed = new EmbedBuilder()
            .setColor("#0099ff")
            .setTitle("📊  Choix du niveau tutoriel")
            .setDescription(`Le membre <@${id}> a sélectionné comme niveau : **${niveau}**.`)
            .setTimestamp()
            .setFooter({ text: "CSRSI - Tutoriel" });

        channel.send({ embeds: [embed] });
    }
}

export function getLogsTutorielDelete(client: Client, memberId: string): void {
    const channel = client.channels.cache.get(IDs.channels.logsTutoriel) as TextChannel | undefined;

    if (channel) {
        const embed: EmbedBuilder = new EmbedBuilder()
            .setColor("#9c0e0e")
            .setTitle("📕 Tutoriel fermé")
            .setDescription(
                `<@${memberId}> a décidé de **fermer** son salon de tutoriel.\n\n` +
                `:small_orange_diamond: Pour rappel, voici la commande permettant **d'ouvrir le tutoriel** pour un membre spécifique :\n\n` +
                `- </open-tutoriel:1413889557291860060>`
            )
            .setFooter({ text: "CSRSI Commnauté" });

        channel.send({
            embeds: [embed]});
    }
}