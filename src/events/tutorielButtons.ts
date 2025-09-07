import {
    Events,
    ActionRowBuilder,
    ButtonBuilder,
    MessageFlags,
    Interaction,
    ButtonInteraction
} from "discord.js";
import {
    getTutorielArrive,
    getTutorielPage0Novice,
    getTutorielPage0Avance,
    getTutorielPage0Expert,
    getTutorielPasse,
    getTutorielPage1Novice,
    getAccesServeur
} from "../embeds/Tutoriel/tutorielEmbed";
import { getLogsTutorielChoixNiveau, getLogsTutorielDelete } from "../embeds/Tutoriel/logsTutoriel";

import IDS from "../handlers/identifiantsHandler.json";

import * as tutorielHandler from "../handlers/Tutoriel/tutorielHandler"

const tutorielChannelsOpened = tutorielHandler.loadData()

export default {
    name: Events.InteractionCreate,
    async execute(interaction: Interaction) {
        if (!interaction.isButton()) return;

        const buttonInteraction = interaction as ButtonInteraction;

        /* const tutorielBtnIds = [
            "NoviceBtn", "AvanceBtn", "ExpertBtn", "Passer", "AccederServeur",
            "SuivantNoviceP1", "SuivantNoviceP2", "SuivantAvanceP1", "SuivantExpertP1", "VersPage1Novice", "VersPage1Avance", "VersPage1Expert"
        ];
        if (!tutorielBtnIds.includes(buttonInteraction.customId)) {
            return;
        }*/

        const cleanChannel: string = buttonInteraction.channel.name
            .replace("🏅・", "")
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, "");

        const cleanUsername: string = buttonInteraction.user.username
            .toLowerCase()
            .replace(/[^a-z0-9-_]/g, "");


        if (cleanUsername !== cleanChannel) {
            try {
                if (!interaction.replied && !interaction.deferred) {
                    await interaction.reply({
                        content: "Vous n'avez pas la possibilité d'intéragir avec ce bouton.",
                        flags: MessageFlags.Ephemeral
                    });
                } else {
                    try {
                        await interaction.editReply({
                            content: "Vous n'avez pas la possibilité d'interagir avec ce bouton.",
                        });
                    } catch (e) {
                        await interaction.followUp({
                            content: "Vous n'avez pas la possibilité d'intéragir avec ce bouton.",
                            flags: MessageFlags.Ephemeral
                        });
                    }
                }
            } catch (err) {
                return;
            }
            return;
        }

        const tutorielArriveBtnIds = ["NoviceBtn", "AvanceBtn", "ExpertBtn"];
        const obj = tutorielChannelsOpened.get(interaction.channel.id)


        const rows = buttonInteraction.message.components.map(row => {
            return new ActionRowBuilder<ButtonBuilder>().addComponents(
                (row as any).components.map((button: any) => {
                    const customId = button.customId ?? button.custom_id;

                    return new ButtonBuilder()
                        .setCustomId(customId)
                        .setLabel(button.label)
                        .setStyle(button.style)
                        .setDisabled(tutorielArriveBtnIds.includes(customId));
                })
            );
        });

        if (!buttonInteraction.replied && !buttonInteraction.deferred) {
            await buttonInteraction.update({
                components: rows,
                embeds: buttonInteraction.message.embeds,
            });
        }

        if (buttonInteraction.customId === "NoviceBtn") {
            const member = buttonInteraction.member as import("discord.js").GuildMember;
            await member.roles.add("1398568621189632102");
            await buttonInteraction.channel?.send(getTutorielPage0Novice());
            getLogsTutorielChoixNiveau(buttonInteraction.client, buttonInteraction.user.id, "Novice");

                        if (obj) {
                obj.niveau = "Novice"
                obj.page = 0
            }

        } else if (buttonInteraction.customId === "AvanceBtn") {
            const member = buttonInteraction.member as import("discord.js").GuildMember;
            await member.roles.add("1398568695181082765");
            await buttonInteraction.channel?.send(getTutorielPage0Avance());
            getLogsTutorielChoixNiveau(buttonInteraction.client, buttonInteraction.user.id, "Avancé");

            if (obj) {
                obj.niveau = "Avance"
                obj.page = 0
            }

        } else if (buttonInteraction.customId === "ExpertBtn") {
            const member = buttonInteraction.member as import("discord.js").GuildMember;
            await member.roles.add("1398568698452774952");
            await buttonInteraction.channel?.send(getTutorielPage0Expert());

            if (obj) {
                obj.niveau = "Expert"
                obj.page = 0
            }

            getLogsTutorielChoixNiveau(buttonInteraction.client, buttonInteraction.user.id, "Expert");
        } else if (buttonInteraction.customId === "Passer") {
            const disabledRows = buttonInteraction.message.components.map(row => {
                return new ActionRowBuilder<ButtonBuilder>().addComponents(
                    (row as any).components.map((button: any) => {
                        const customId = button.customId ?? button.custom_id;
                        return new ButtonBuilder()
                            .setCustomId(customId)
                            .setLabel(button.label)
                            .setStyle(button.style)
                            .setDisabled(true);
                    })
                );
            });

            if (!buttonInteraction.replied && !buttonInteraction.deferred) {
                await buttonInteraction.update({
                    components: disabledRows,
                    embeds: buttonInteraction.message.embeds,
                });
            } else {
                await buttonInteraction.editReply({
                    components: disabledRows,
                    embeds: buttonInteraction.message.embeds,
                });
            }

            const member = buttonInteraction.member as import("discord.js").GuildMember;
            await member.roles.add("1398973780335919167");
            await member.roles.remove("1398589006052196462");
            await buttonInteraction.channel?.send(getTutorielPasse());

            getLogsTutorielDelete(buttonInteraction.client, buttonInteraction.user.id);

                        if (obj) {
                obj.status = "fermé"
            }

            setTimeout(async () => {
                if (member) {
                    await buttonInteraction.channel?.delete("Salon fermé suite au tutoriel passé.");
                }
            }, 2 * 60 * 1000);
        } else if (buttonInteraction.customId === "AccederServeur") {
            const member = buttonInteraction.member as import("discord.js").GuildMember;
            await member.roles.add(IDS.roles.membre)
            await buttonInteraction.followUp({ embeds: [getAccesServeur().embeds[0]], flags: MessageFlags.Ephemeral });

                        if (obj) {
                obj.status = "ouvert"
            }
        }

        // Page 1

        else if (buttonInteraction.customId === "VersPage1Novice") {
            await buttonInteraction.channel?.send(getTutorielPage1Novice());
                        if (obj) {
                obj.page = 1
            }
        }
    },
};
