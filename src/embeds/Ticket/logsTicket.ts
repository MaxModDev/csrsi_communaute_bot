import { Client, EmbedBuilder, TextChannel } from "discord.js";

export function getTicketOuvertEmbed(
    client: Client,
    membre: string,
    typeTicket: string,
    salon: TextChannel,
    salonID: string
) {
    const channel = client.channels.cache.get(salon.id) as TextChannel;

    if (!channel || !channel.isTextBased()) return;

    const now = new Date();
    const jour = now.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
    const heure = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const embed = new EmbedBuilder()
        .setColor(3862784)
        .setTitle("🟢 Ticket ouvert")
        .setDescription(
            `<#${salonID}> a été ouvert ! Voici les détails :\n\n` +
            `- **Type :** ${typeTicket}\n\n` +
            `- **Ouvert par :** <@${membre}>\n\n` +
            `- **Date :** ${jour} à ${heure}`
        )
        .setFooter({ text: "CSRSI Communauté" });

    return { content: null, embed };
}

export function getTicketFermeEmbed(
    client: Client,
    membreid: string,
    typeTicket: string,
    modId: string,
    salon: TextChannel,
    salonID: string
) {
    const now = new Date();
    const jour = now.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
    const heure = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const embed = new EmbedBuilder()
        .setColor(12257288)
        .setTitle("🔴 Ticket fermé")
        .setDescription(
            `<#${salonID}> a été fermé ! Voici les détails :\n\n` +
            `- **Type :** ${typeTicket}\n\n` +
            `- **Ouvert par :** <@${membreid}>\n\n` +
            `- **Fermé par :** <@${modId}>\n\n` +
            `- **Date :** ${jour} à ${heure}`
        )
        .setFooter({ text: "CSRSI Communauté" });

    return { content: null, embed };
}

export function getTicketSupprimeEmbed(
    client: Client,
    membreid: string,
    typeTicket: string,
    modId: string,
    salon: TextChannel,
    salonID: string
) {
    const now = new Date();
    const jour = now.toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric" });
    const heure = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const embed = new EmbedBuilder()
        .setColor(0xFF0000)
        .setTitle("❌ Ticket supprimé")
        .setDescription(
            `Un ticket a été supprimé ! Voici les détails :\n\n` +
            `- **Type :** ${typeTicket}\n\n` +
            `- **Ouvert par :** <@${membreid}>\n\n` +
            `- **Fermé par :** <@${modId}>\n\n` +
            `- **Date :** ${jour} à ${heure}`
        )
        .setFooter({ text: "CSRSI Communauté" });

    return { content: null, embed };
}

export function getTicketReclameEmbed(
    client: Client,
    membreId: string,
    modId: string,
    typeTicket: string,
    salonID: string
) {
    const now = new Date();
    const jour = now.toLocaleDateString("fr-FR");
    const heureMinute = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });

    const embed = new EmbedBuilder()
        .setTitle("🔵 Ticket réclamé")
        .setDescription(
            `<#${salonID}> a été réclamé ! Voici les détails :\n\n` +
            `- **Type :** ${typeTicket}\n\n` +
            `- **Réclamé par :** <@${modId}>\n\n`+
            `- **Ouvert par :** <@${membreId}>\n\n` +
            `- **Date :** ${jour} à ${heureMinute}`
        )
        .setColor(39423)
        .setFooter({ text: "CSRSI Communauté" });

    const content = null;

    return { content, embed };
}

export function getTicketSupprimeDM(date: string, raison: string, typeTicket: string) {
    const embed = new EmbedBuilder()
        .setTitle("💡 Ticket supprimé")
        .setDescription(
            `Votre ticket ouvert le **${date}** a été supprimé par un membre du staff ! Le type de ticket que vous avez ouvert est : "**${typeTicket}**".\n\n` +
            `- **Raison donnée :** ${raison}\n\n` +
            `> :small_orange_diamond: Vous considérez cette suppression de ticket abusive, sans raison et / ou sans consentement ?\n` +
            `> \n` +
            `> **-> Contactez la direction du CSRSI en MP.**\n\n` +
            `🎈 Dans un autre cas, bonne continuation !`
        )
        .setColor(16777092)
        .setFooter({
            text: "CSRSI Communauté",
            iconURL: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68ae27c2&is=68acd642&hm=e2b04c17128655c21af8a7bc63e1a2861d36ddd1ed0f8a5e8cf18eee8b790835&",
        });

    return {
        content: null,
        embeds: [embed],
        username: "Système de ticket",
        avatar_url: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68ae27c2&is=68acd642&hm=e2b04c17128655c21af8a7bc63e1a2861d36ddd1ed0f8a5e8cf18eee8b790835&",
        attachments: []
    };
}

export function getTicketFermetureDM(date: string, raison: string, typeTicket: string) {
    const embed = {
        title: "💡 Ticket fermé",
        description: `Votre ticket ouvert le **${date}** a été fermé par un membre du staff ! Le type de ticket que vous avez ouvert est : "**${typeTicket}**".\n\n` +
            `- **Raison donnée :** ${raison}\n\n` +
            `> :small_orange_diamond: Vous considérez cette fermeture de ticket abusive, sans raison et / ou sans consentement ?\n` +
            `> \n` +
            `> **-> Contactez la direction du CSRSI en MP.**\n\n` +
            `🎈 Dans un autre cas, bonne continuation !`,
        color: 16777092,
        footer: {
            text: "CSRSI Communauté",
            icon_url: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68ae27c2&is=68acd642&hm=e2b04c17128655c21af8a7bc63e1a2861d36ddd1ed0f8a5e8cf18eee8b790835&"
        }
    };

    return {
        content: null,
        embeds: [embed],
        username: "Système de ticket",
        avatar_url: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68ae27c2&is=68acd642&hm=e2b04c17128655c21af8a7bc63e1a2861d36ddd1ed0f8a5e8cf18eee8b790835&",
        attachments: []
    };
}
