import {ActionRowBuilder, ButtonBuilder, ButtonStyle, Client, EmbedBuilder, TextChannel} from "discord.js";

export function getAdministrationTicketEmbed(client: Client, membre: string, role: string, salon:TextChannel) {
    const channel = client.channels.cache.get(salon.id) as TextChannel;

    if (!channel || !channel.isTextBased()) return;

    const embed = new EmbedBuilder()
        .setColor(8719115)
        .setTitle("🎀 Administration")
        .setDescription(
            "Un membre de l'administration vous prendra en charge dans les temps qui suivent.\n\n" +
            "> :pushpin: Veuillez **indiquer la raison de votre ticket** afin que nous puissions répondre à votre demande le plus rapidement possible.\n\n" +
            "Bien à vous,\n\n" +
            "La direction du CSRSI."
        )
        .setFooter({ text: "CSRSI Communauté" });

    const content = `Bienvenue <@${membre}> sur votre ticket pour contacter l'<@&${role}> !`;

    const claimButton = new ButtonBuilder()
        .setCustomId("claim-ticket")
        .setLabel("Réclamer")
        .setStyle(ButtonStyle.Success);

    const closeButton = new ButtonBuilder()
        .setCustomId("close-ticket")
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger);

    const deleteButton = new ButtonBuilder()
        .setCustomId("delete-ticket")
        .setLabel("Supprimer")
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(claimButton, closeButton, deleteButton);

    return { content, embed, row };
}

export function getModerationTicketEmbed(membreID: string) {

    const embed = new EmbedBuilder()
        .setColor(8719115)
        .setTitle("🎀 Modération")
        .setDescription(
            "Un membre de la modération vous prendra en charge dans les temps qui suivent.\n\n" +
            "> 📌 N'oubliez pas d'inclure les éléments essentiels comme le **nom d'utilisateur** du fautif, une **description détaillée** de l'infraction et une **preuve vidéo** pour soutenir votre signalement.\n\n" +
            "Bien à vous,\n\nLa direction du CSRSI."
        )
        .setFooter({ text: "CSRSI Communauté" });

    const content = `Bienvenue <@${membreID}> sur votre ticket pour contacter la <@&1409491375812120656> !`;

    const claimButton = new ButtonBuilder()
        .setCustomId("claim-ticket")
        .setLabel("Réclamer")
        .setStyle(ButtonStyle.Success);

    const closeButton = new ButtonBuilder()
        .setCustomId("close-ticket")
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger);

    const deleteButton = new ButtonBuilder()
        .setCustomId("delete-ticket")
        .setLabel("Supprimer")
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(claimButton, closeButton, deleteButton);

    return { content, embed, row };
}

export function getSupportTicketEmbed(membreID: string) {

    const embed = new EmbedBuilder()
        .setColor(8719115)
        .setTitle("🎀 Support")
        .setDescription(
            "Un membre du support vous prendra en charge dans les temps qui suivent.\n\n" +
            "> 📌 Veuillez **indiquer la raison de votre ticket** afin que nous puissions répondre à votre demande le plus rapidement possible.\n\n" +
            "Bien à vous,\n\nLa direction du CSRSI."
        )
        .setFooter({ text: "CSRSI Communauté" });

    const content = `Bienvenue <@${membreID}> sur votre ticket pour contacter le <@&1410569755789758535> !`;

    const claimButton = new ButtonBuilder()
        .setCustomId("claim-ticket")
        .setLabel("Réclamer")
        .setStyle(ButtonStyle.Success);

    const closeButton = new ButtonBuilder()
        .setCustomId("close-ticket")
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger);

    const deleteButton = new ButtonBuilder()
        .setCustomId("delete-ticket")
        .setLabel("Supprimer")
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(claimButton, closeButton, deleteButton);

    return { content, embed, row };
}

export function getPartenariatTicketEmbed(membreID: string) {
    const embed = new EmbedBuilder()
        .setColor(8719115)
        .setTitle("🎀 Partenariat")
        .setDescription(
            "Un membre de l'administration vous prendra en charge dans les temps qui suivent.\n\n" +
            "> 📌 Veuillez **envoyer directement la publicité** de votre serveur discord afin que nous puissions répondre à votre demande le plus rapidement possible.\n\n" +
            "Bien à vous,\n\n" +
            "La direction du CSRSI."
        )
        .setFooter({ text: "CSRSI Communauté" });

    const content = `Bienvenue <@${membreID}> sur votre ticket pour organiser un **partenariat** !\n\n||Pour : <@&1408866401430540408>||`;

    const claimButton = new ButtonBuilder()
        .setCustomId("claim-ticket")
        .setLabel("Réclamer")
        .setStyle(ButtonStyle.Success);

    const closeButton = new ButtonBuilder()
        .setCustomId("close-ticket")
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger);

    const deleteButton = new ButtonBuilder()
        .setCustomId("delete-ticket")
        .setLabel("Supprimer")
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(claimButton, closeButton, deleteButton);

    return { content, embed, row };
}

export function getRecrutementRPTicketEmbed(membreID: string) {
    const embed = new EmbedBuilder()
        .setColor(8719115)
        .setTitle("🎀 Recrutement RP")
        .setDescription(
            "Un membre de l'administration vous prendra en charge dans les temps qui suivent.\n\n" +
            "> 📌 Veuillez **décrire votre demande** concernant votre souhait. Quel département souhaitez-vous rejoindre ?\n\n" +
            "Bien à vous,\n\n" +
            "La direction du CSRSI."
        )
        .setFooter({ text: "CSRSI Communauté" });

    const content = `Bienvenue <@${membreID}> sur votre ticket pour un **recrutement RP** !\n\n||Pour : <@&1408866401430540408> et <@&1410569755789758535>||`;

    const claimButton = new ButtonBuilder()
        .setCustomId("claim-ticket")
        .setLabel("Réclamer")
        .setStyle(ButtonStyle.Success);

    const closeButton = new ButtonBuilder()
        .setCustomId("close-ticket")
        .setLabel("Fermer")
        .setStyle(ButtonStyle.Danger);

    const deleteButton = new ButtonBuilder()
        .setCustomId("delete-ticket")
        .setLabel("Supprimer")
        .setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>()
        .addComponents(claimButton, closeButton, deleteButton);

    return { content, embed, row };
}
