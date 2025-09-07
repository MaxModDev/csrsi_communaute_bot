import { BotEvent } from "../types";
import { Events, GuildMember, ChannelType, PermissionsBitField } from "discord.js";
import { getTutorielArrive } from "../embeds/Tutoriel/tutorielEmbed";

import IDs from "../handlers/identifiantsHandler.json"

import * as tutorielHandler from "../handlers/Tutoriel/tutorielHandler"

const tutorielChannelsOpened = tutorielHandler.loadData()

const BienvenueChannelID = IDs.categories.tutoriel;

const event: BotEvent = {
    name: Events.GuildMemberAdd,
    async execute(member: GuildMember) {
        if (member.user.bot) return;

        await member.roles.add("1398589006052196462", "Membre rejoint");
        console.log("Un membre a rejoint le serveur : " + member.user.tag);

        const guild = member.guild;

        const salonCreated = await guild.channels.create({
            name: `🏅・${member.user.username}`,
            type: ChannelType.GuildText,
            parent: BienvenueChannelID,
            permissionOverwrites: [
                {
                    id: member.id,
                    allow: [PermissionsBitField.Flags.ViewChannel, PermissionsBitField.Flags.SendMessages],
                },
                {
                    id: guild.roles.everyone.id,
                    deny: [PermissionsBitField.Flags.ViewChannel],
                },
            ],
        });

        const { embeds, components } = getTutorielArrive(member.id);
        await salonCreated.send({ content: `<@${member.id}>`, embeds, components });

        tutorielChannelsOpened.set(salonCreated.id, {
            membreId: member.id,
            salonId: salonCreated.id,
            page: -1,
            accesServeur: false,
            status: "ouvert"
        })

        tutorielHandler.saveData(tutorielChannelsOpened)
    },
};

export default event;
