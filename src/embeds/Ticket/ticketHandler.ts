import {
    Client,
    EmbedBuilder,
    ActionRowBuilder,
    StringSelectMenuBuilder, TextChannel
} from "discord.js";

export function getTicketEmbed(client: Client) {
    const channel = client.channels.cache.get("1399745530346864681") as TextChannel;

    if (!channel || !channel.isTextBased()) return;

    const embed = new EmbedBuilder()
        .setColor("#4b0505")
        .setTitle("🎯  Ouvrir un ticket")
        .setDescription(
            `Vous avez besoin d'**aide ou d'informations** ? Ouvrez un ticket en sélectionnant le **type approprié** ci-dessous.`
        )
        .setFooter({ text: "Un membre du staff vous prendra rapidement en charge." });

    const selectMenu = new StringSelectMenuBuilder()
        .setCustomId("Ticket-type-select")
        .setPlaceholder("📌 Choisissez le type de ticket")
        .addOptions([
            {
                label: "🎀 Administration",
                description: "Candidature au staff et demandes spécifiques",
                value: "administration-ticket",
            },
            {
                label: "🏠 Support",
                description: "Demander une information ou une récompense",
                value: "support-ticket",
            },
            {
                label: "🧸 Modération",
                description: "Signaler un comportement inapproprié",
                value: "modération-ticket",
            },
            {
                label: "📕 Partenariat",
                description: "Soumettre une demande de partenariat",
                value: "partenariat-ticket",
            },
            {
                label: "🏅 Recrutement RP",
                description: "Procédure de recrutement roleplay",
                value: "recrutement-ticket",
            },
        ]);

    const row = new ActionRowBuilder<StringSelectMenuBuilder>().addComponents(selectMenu);

    return {embed, row}
}
