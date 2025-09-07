import { BotEvent } from "../types";
import {
    Events,
    ChannelType,
    Interaction,
    PermissionFlagsBits,
    PermissionsBitField,
    TextInputStyle,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    MessageFlags,
    TextChannel,
    Guild,
    Client,
    GuildMember,
    ModalBuilder, TextInputBuilder
} from "discord.js";

import * as fs from 'fs';
import * as path from 'path';

const ticketsFilePath = path.join(__dirname, '../handlers/ticketsOpened.json');

import {
    getAdministrationTicketEmbed,
    getModerationTicketEmbed,
    getSupportTicketEmbed,
    getPartenariatTicketEmbed,
    getRecrutementRPTicketEmbed
} from "../embeds/Ticket/messagesTicket";
import { getTicketOuvertEmbed, getTicketReclameEmbed, getTicketFermetureDM, getTicketFermeEmbed, getTicketSupprimeEmbed, getTicketSupprimeDM } from "../embeds/Ticket/logsTicket";

import IDs from "../handlers/identifiantsHandler.json";

type TicketInfo = {
    membreId: string;
    type: string;
    modId?: string;
    openedAt: Date;
    status: "ouvert" | "réclamé" | "fermé";
};



function loadTickets(): Map<string, TicketInfo> {
    try {
        if (!fs.existsSync(ticketsFilePath)) {
            return new Map<string, TicketInfo>();
        }

        const data = fs.readFileSync(ticketsFilePath, "utf-8");

        const dataJson: [string, TicketInfo][] = JSON.parse(data);

        dataJson.forEach(([key, ticket]) => {
            ticket.openedAt = new Date(ticket.openedAt);
        })

        console.log("Données des tickets : ", dataJson);

        return new Map<string, TicketInfo>(dataJson);
    } catch (e) {
        console.error("Erreur lors du chargement des tickets via JSON : " + e)
        return new Map<string, TicketInfo>();
    }
}


function saveTicket(tickets: Map<string, TicketInfo>) {
    try {
        const dataToStore = Array.from(tickets.entries());
        const jsonString = JSON.stringify(dataToStore, null, 4);

        fs.writeFileSync(ticketsFilePath, jsonString);

    } catch (error) {
        console.error("❌ ERREUR CRITIQUE lors de la sauvegarde du fichier : ", error);
    }
}

function resetTickets() {
    const emptyTicket = new Map<string, TicketInfo>();
    saveTicket(emptyTicket);
}

// resetTickets();

const ticketOpened = loadTickets()


export const event: BotEvent = {
    name: Events.InteractionCreate,
    once: false,

    async execute(interaction: Interaction) {

        const guild = interaction.guild;
        try {

            // Ticket handler (menu)

            if (interaction.isStringSelectMenu()) {
                const identifiant: string = interaction.customId;
                const valeur: string = interaction.values[0];

                if (identifiant !== "Ticket-type-select") return;

                const confirmEmbed = new EmbedBuilder()
                    .setTitle("📕 Confirmation d'ouverture")
                    .setDescription(`\nÊtes-vous sûr de vouloir ouvrir le ticket **${valeur.replace("-ticket", "")}** ?`)
                    .setColor("#2ECC71");

                const confirmButtons = new ActionRowBuilder<ButtonBuilder>().addComponents(
                    new ButtonBuilder()
                        .setCustomId(`confirm-open-ticket:${valeur}`)
                        .setStyle(ButtonStyle.Success)
                        .setLabel("Confirmer"),
                );

                await interaction.reply({ embeds: [confirmEmbed], components: [confirmButtons], flags: MessageFlags.Ephemeral });
            }

            // Ticket handler (boutons)

            if (interaction.isButton()) {

                if (interaction.replied || interaction.deferred) {
                    return;
                }

                const [identifiant, ticketType] = interaction.customId.split(":");

                // Ouverture du ticket

                if (identifiant === "confirm-open-ticket") {

                    const existingTicket = Array.from(ticketOpened.values())
                        .find(ticket => ticket.membreId === interaction.user.id
                            && ticket.type === ticketType.replace("-ticket","")
                            && ticket.status === "ouvert");

                    if (existingTicket) {
                        await interaction.reply({
                            content: "❌ Vous avez déjà ouvert un ticket.",
                            flags: MessageFlags.Ephemeral
                        });
                        return;
                    }

                    await interaction.deferReply({ flags: MessageFlags.Ephemeral });

                    const ticketCategorieID = IDs.categories.tickets;

                    if (!guild) {
                        await interaction.editReply("❌ Guild introuvable.");
                        return;
                    }

                    const createdChannel = await guild.channels.create({
                        name: `${interaction.user.username}-${ticketType.replace("-ticket","")}`,
                        type: ChannelType.GuildText,
                        parent: ticketCategorieID,
                    });

                    await interaction.editReply("✅ Le ticket a été correctement ouvert !");

                    // Mise à jour de la liste des tickets ouverts

                    ticketOpened.set(createdChannel.id, {
                        membreId: interaction.user.id,
                        type: ticketType.replace("-ticket", ""),
                        openedAt: new Date(),
                        status: "ouvert",
                    })

                    saveTicket(ticketOpened)

                    const ouvert = getTicketOuvertEmbed(
                        interaction.client,
                        interaction.user.id,
                        ticketType.replace("-ticket", ""),
                        createdChannel,
                        createdChannel.id
                    );

                    const LogsTicketChannel = interaction.client.channels.cache.get(IDs.channels.logsTicket) as TextChannel;
                    const { content: ouvertContent, embed: ouvertEmbed } = ouvert;
                    await LogsTicketChannel.send({ content: ouvertContent, embeds: [ouvertEmbed] });

                    // Envoie de l'embed administration
                    if (createdChannel.isTextBased() && ticketType.replace("-ticket","") === "administration") {

                        const permissions = [
                            {
                                id: guild.roles.everyone.id,
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.administration,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            }
                        ]

                        await createdChannel.permissionOverwrites.set(permissions)


                        const result = getAdministrationTicketEmbed(
                            interaction.client,
                            interaction.user.id,
                            IDs.roles.administration,
                            createdChannel
                        );

                        if (result) {
                            const { content, embed, row } = result;
                            await createdChannel.send({ content, embeds: [embed], components: [row] });
                        } else {
                        }
                    }

                    if (createdChannel.isTextBased() && (ticketType.replace("-ticket","") === "modération") || ticketType.replace("-ticket","") === "moderation") {
                        const permissions = [
                            {
                                id: guild.roles.everyone.id,
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.administration,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
                            },
                            {
                                id: IDs.roles.moderation,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            }
                        ]

                        await createdChannel.permissionOverwrites.set(permissions)


                        const result = getModerationTicketEmbed(
                            interaction.user.id,
                        );

                        if (result) {
                            const { content, embed, row } = result;
                            await createdChannel.send({ content, embeds: [embed], components: [row] });
                        } else {
                        }
                    }

                    // Envoie de l'embed support

                    if (createdChannel.isTextBased() && ticketType.replace("-ticket","") === "support") {
                        const permissions = [
                            {
                                id: guild.roles.everyone.id,
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.support,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.moderation,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
                            }
                        ]

                        await createdChannel.permissionOverwrites.set(permissions)

                        const result = getSupportTicketEmbed(
                            interaction.user.id,
                        );

                        if (result) {
                            const { content, embed, row } = result;
                            await createdChannel.send({ content, embeds: [embed], components: [row] });
                        } else {
                        }
                    }

                    // PARTENARIAT
                    if (createdChannel.isTextBased() && ticketType.replace("-ticket","") === "partenariat") {
                        const permissions = [
                            {
                                id: guild.roles.everyone.id,
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.administration,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            }
                        ]

                        await createdChannel.permissionOverwrites.set(permissions)

                        const result = getPartenariatTicketEmbed(
                            interaction.user.id,
                        );

                        if (result) {
                            const { content, embed, row } = result;
                            await createdChannel.send({ content, embeds: [embed], components: [row] });
                        } else {
                        }
                    }

                    // RECRUTEMENT
                    if (createdChannel.isTextBased() && ticketType.replace("-ticket","") === "recrutement") {
                        const permissions = [
                            {
                                id: guild.roles.everyone.id,
                                deny: [PermissionFlagsBits.ViewChannel],
                            },
                            {
                                id: interaction.user.id,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.support,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages, PermissionFlagsBits.AttachFiles],
                            },
                            {
                                id: IDs.roles.administration,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages],
                            }
                        ]

                        await createdChannel.permissionOverwrites.set(permissions)

                        const result = getRecrutementRPTicketEmbed(
                            interaction.user.id,
                        );

                        if (result) {
                            const { content, embed, row } = result;
                            await createdChannel.send({ content, embeds: [embed], components: [row] });
                        } else {
                        }
                    }

                }



                // Gestion du claim

                if (identifiant === "claim-ticket") {
                    const ActualChannel = interaction.channel as TextChannel;
                    const ModeratorID = interaction.user.id;
                    const ticketInfos = ticketOpened.get(ActualChannel.id);


                    const modMember = await guild.members.fetch(ModeratorID).catch(() => null) as GuildMember | null;

                    if (ticketInfos.membreId === interaction.user.id) {await interaction.reply({content: "Tu ne peux pas réclamer ton propre ticket !", flags: MessageFlags.Ephemeral}); return;}

                    if (!ticketInfos) {console.log("❌ Ticket non trouvé"); return;}

                    if (ticketInfos.status === "réclamé") {
                        await interaction.reply({ content: `❌ Ce ticket est déjà réclamé par <@${ticketInfos.modId}>`, flags: MessageFlags.Ephemeral });
                        return;
                    }

                    if (ticketInfos.status === "fermé") {
                        await interaction.reply({ content: `Un ticket fermé ne peut pas être réclamé.`, flags: MessageFlags.Ephemeral });
                        return;
                    }


                    ticketInfos.status = "réclamé"
                    ticketInfos.modId = ModeratorID
                    saveTicket(ticketOpened)

                    const MemberID = ticketInfos.membreId
                    const logsTicket = interaction.client.channels.cache.get(IDs.channels.logsTicket) as TextChannel;

                    const reclame = getTicketReclameEmbed(
                        interaction.client,
                        MemberID,
                        ModeratorID,
                        ticketInfos.type,
                        ActualChannel.id
                    );

                    const { content: reclameContent, embed: reclameEmbed } = reclame;
                    await logsTicket.send({ content: reclameContent, embeds: [reclameEmbed] });
                    await ActualChannel.send({ content: `> Bonne nouvelle, <@${ModeratorID}> s'occupera de votre ticket !` });
                }

                // Gestion de la suppression (nécessite administration pour tous les types)

                if (identifiant === "delete-ticket") {
                    const modMember = interaction.member as GuildMember | null;

                    if (!modMember || !modMember.roles.cache.has(IDs.roles.administration)) {
                        await interaction.reply({ content: "Tu ne peux pas supprimer ton ticket, mais tu peux le **fermer** avec le bouton de gauche.", flags: MessageFlags.Ephemeral });
                        return;
                    }

                    const confirmDeletEmbed = new EmbedBuilder()
                        .setTitle("📕 Confirmation de suppression")
                        .setDescription(`\nÊtes-vous sûr de vouloir supprimer ce ticket ?`)
                        .setColor("#b80c00");

                    const confirmDeletButtons = new ActionRowBuilder<ButtonBuilder>().addComponents(
                        new ButtonBuilder()
                            .setCustomId(`confirm-delete-ticket`)
                            .setStyle(ButtonStyle.Danger)
                            .setLabel("Supprimer"),
                    );

                    await interaction.reply({ embeds: [confirmDeletEmbed], components: [confirmDeletButtons], flags: MessageFlags.Ephemeral });

                }

                // Suppression du ticket

                if (identifiant === "confirm-delete-ticket") {

                    const modal = new ModalBuilder()
                        .setCustomId("raison-suppression-ticket")
                        .setTitle("Raison de la suppression");

                    const inputRaisonModal = new TextInputBuilder()
                        .setCustomId("raisonInput")
                        .setLabel("Pourquoi supprimer le ticket ?")
                        .setStyle(TextInputStyle.Short)
                        .setMinLength(5)
                        .setMaxLength(1000)
                        .setPlaceholder("Raison de la suppression")
                        .setRequired(true);

                    const actionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(inputRaisonModal);
                    modal.addComponents(actionRow);

                    await interaction.showModal(modal);
                }

                // Confirmation fermeture du ticket (pas suppression)

                if (identifiant === "close-ticket") {

                    const ticketInfo = ticketOpened.get(interaction.channel.id)

                    if (ticketInfo.status == "fermé") {
                        await interaction.reply({ content: `Le ticket est déjà fermé.`, flags: MessageFlags.Ephemeral });
                        return;
                    }

                    const confirmCloseEmbed = new EmbedBuilder()
                        .setTitle("📕 Confirmation de fermeture")
                        .setDescription(`\nÊtes-vous sûr de vouloir fermer ce ticket ?`)
                        .setColor("#9a0000");

                    const confirmCloseButtons = new ActionRowBuilder<ButtonBuilder>().addComponents(
                        new ButtonBuilder()
                            .setCustomId(`confirm-close-ticket`)
                            .setStyle(ButtonStyle.Danger)
                            .setLabel("Fermer"),
                    );

                    await interaction.reply({ embeds: [confirmCloseEmbed], components: [confirmCloseButtons], flags: MessageFlags.Ephemeral });
                }

                // Fermeture du ticket

                if (identifiant === "confirm-close-ticket") {

                    const ticketInfo = ticketOpened.get(interaction.channel.id)

                    const modalClose = new ModalBuilder()
                        .setCustomId("raison-close-ticket")
                        .setTitle("Raison de la fermeture");

                    const inputRaisonModal = new TextInputBuilder()
                        .setCustomId("raisonInput")
                        .setLabel("Pourquoi fermer le ticket ?")
                        .setStyle(TextInputStyle.Short)
                        .setMinLength(5)
                        .setMaxLength(1000)
                        .setPlaceholder("Raison de la fermeture")
                        .setRequired(true);


                    const actionRow = new ActionRowBuilder<TextInputBuilder>().addComponents(inputRaisonModal);
                    modalClose.addComponents(actionRow);

                    await interaction.showModal(modalClose);
                    return

                }

            }

            if (interaction.isModalSubmit()) {

                // Raison suppression

                if (interaction.customId == "raison-suppression-ticket") {
                    const raison = interaction.fields.getTextInputValue("raisonInput");

                    const ActualChannel = interaction.channel as TextChannel;
                    const ticketInfos = ticketOpened.get(ActualChannel.id);
                    const LogsTicketChannel = interaction.client.channels.cache.get(IDs.channels.logsTicket) as TextChannel;
                    const ModeratorID = interaction.user.id;

                    const result = getTicketSupprimeEmbed(
                        interaction.client,
                        ticketInfos.membreId,
                        ticketInfos.type,
                        ModeratorID,
                        ActualChannel,
                        ActualChannel.id
                    );

                    const { content, embed } = result;
                    await LogsTicketChannel.send({ content, embeds: [embed] });

                    const supprimeDM = getTicketSupprimeDM(
                        ticketInfos.openedAt.toLocaleDateString("fr-FR"),
                        raison,
                        ticketInfos.type
                    );

                    const membreInstance = await interaction.guild?.members.fetch(ticketInfos.membreId);
                    if (!membreInstance) {return}
                    await membreInstance.send({ content: supprimeDM.content, embeds: supprimeDM.embeds });


                    ticketOpened.delete(ActualChannel.id)
                    saveTicket(ticketOpened)


                    await ActualChannel.delete(`Suppression du ticket par ${interaction.user.tag} (raison: ${raison})`);
                }

                // Raison fermeture

                if (interaction.customId == "raison-close-ticket") {
                    const raison = interaction.fields.getTextInputValue("raisonInput");

                    const actualChannel2Fermeture = interaction.channel as TextChannel;
                    const ticketInfos = ticketOpened.get(actualChannel2Fermeture.id);

                    if (!ticketInfos) {console.log("❌ Ticket non trouvé"); return;}

                    ticketInfos.status = "fermé"
                    saveTicket(ticketOpened)

                    const LogsTicketChannel = interaction.client.channels.cache.get(IDs.channels.logsTicket) as TextChannel;

                    const moderatorId = ticketInfos.modId ?? interaction.user.id;
                    if (!ticketInfos.modId) {
                        ticketInfos.modId = moderatorId;
                    }

                    const ferme = getTicketFermeEmbed(
                        interaction.client,
                        ticketInfos.membreId,
                        ticketInfos.type,
                        interaction.user.id,
                        actualChannel2Fermeture,
                        actualChannel2Fermeture.id
                    );

                    const { content, embed } = ferme;

                    await LogsTicketChannel.send({ content, embeds: [embed] });

                    await actualChannel2Fermeture.send({content: `**> Le ticket a été fermé par <@${interaction.user.id}>.**`})

                    const typeRaw = ticketInfos.type ?? "";
                    const typeNorm = typeRaw
                        .toLowerCase()
                        .normalize("NFD")
                        .replace(/[\u0300-\u036f]/g, "")
                        .replace(/\s+/g, "-");

                    const isImportant =
                        typeNorm.includes("administration") ||
                        typeNorm.includes("moder") ||
                        typeNorm.includes("recrutement");

                    const fallbackParent = IDs.categories["Tickets-a-garder"];
                    const parentId = (isImportant ? IDs.categories["Tickets-a-garder"] : IDs.categories["Tickets-non-importants"]) ?? fallbackParent;

                    await actualChannel2Fermeture.edit({
                        permissionOverwrites: [
                            {
                                id: ticketInfos.membreId,
                                deny: [PermissionFlagsBits.ViewChannel]
                            },
                            {
                                id: interaction.guild.roles.everyone,
                                deny: [PermissionFlagsBits.ViewChannel]
                            },
                            {
                                id: IDs.roles.administration,
                                allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages]
                            }
                        ],
                        parent: parentId,
                        name: `f-${actualChannel2Fermeture.name}`
                    });



                    if (ticketInfos.membreId !== interaction.user.id) {
                        const MPMessage = getTicketFermetureDM(
                            ticketInfos.openedAt.toLocaleDateString("fr-FR"),
                            raison,
                            ticketInfos.type
                        );

                        const membreInstance = await interaction.guild?.members.fetch(ticketInfos.membreId);
                        if (!membreInstance) {return}
                        await membreInstance.send({ content: MPMessage.content, embeds: MPMessage.embeds });
                    }
                }
            }

        } catch (error) {
            console.error("Erreur:", error);
        }
    }
};
