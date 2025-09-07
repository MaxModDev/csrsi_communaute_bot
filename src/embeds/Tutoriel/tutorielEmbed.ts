import {
    EmbedBuilder,
    ButtonBuilder,
    ButtonStyle,
    ActionRowBuilder,
    APIEmbed,
    MessagePayload,
    MessageFlags
} from "discord.js";


export function getTutorielArrive(userId: string) {
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#400b06")
        .setTitle("📕 Tutoriel d'arrivée")
        .setFooter({
            text: "Direction du CSRSI",
            iconURL:
                "https://cdn.discordapp.com/attachments/1398300917823963261/1398551111287181454/CSRSI.png?ex=6885c5b8&is=68847438&hm=9bbf258cfda04827539cdc51565b5921faa3c3f8ba534cd4b55a04fe7bd5a512&",
        })
        .setDescription(
            `**Bienvenue <@${userId}> sur le serveur du CSRSI !**\n\n` +
            `> :ribbon: Nous sommes ravis de t'accueillir parmi nous et espérons que ton expérience sur le serveur sera agréable !\n\n` +
            `Ce salon personnel te servira de guide à travers **plusieurs tutoriels ciblés** pour t'aider à prendre tes marques rapidement !\n\n` +
            `> :medal: Info importante, le CSRSI est un projet de type **semi-serious RP**, avec un système de rôles whitelists et de rôles XP.\n\n` +
            `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯\n\n` +
            `:pushpin: Afin d’adapter nos tutoriels, annonces et accompagnements à ton niveau en roleplay, merci de cliquer sur le **bouton correspondant le mieux à ton profil** :\n\n` +
            `- :small_orange_diamond: **Novice :** Tu **débutes dans le serious ou semi-serious RP**, ou tu as très peu d’expérience.\n\n` +
            `- :small_orange_diamond: **Avancé :** Tu as déjà joué dans ce type de projet, principalement en tant qu’agent **sans responsabilités hiérarchiques**.\n\n` +
            `- :small_orange_diamond: **Expert :** Tu maîtrises le S-RP et as occupé des **postes à responsabilités** ou dirigé des projets similaires.\n\n` +
            `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯\n\n` +
            `> Selon ton choix, un rôle te sera attribué pour personnaliser les tutoriels et les annonces RP/HRP que tu recevras. Il sera toujours possible de modifier ton rôle ultérieurement par <#1399745530346864681>.`
        );

    const NoviceBtn = new ButtonBuilder().setCustomId("NoviceBtn").setLabel("Novice").setStyle(ButtonStyle.Success);
    const AvanceBtn = new ButtonBuilder().setCustomId("AvanceBtn").setLabel("Avancé").setStyle(ButtonStyle.Primary);
    const ExpertBtn = new ButtonBuilder().setCustomId("ExpertBtn").setLabel("Expert").setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(NoviceBtn, AvanceBtn, ExpertBtn);
    return { embeds: [tutorielEmbed], components: [row] };
}


// SOMMAIRE - PAGE 0


export function getTutorielPage0Novice() {
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#119b33")
        .setTitle("📗 Tutoriel novice")
        .setAuthor({ name: "Sommaire" })
        .setFooter({ text: "Direction du CSRSI - Page 0/5", iconURL: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68bca842&is=68bb56c2&hm=fcf1baf5c6c9b3dc2abf4cbc546cece7a0b7d76e14edddb4cb5d1c593f247a61&" })
        .setDescription(
            "> Ce tutoriel vous guidera dans l’apprentissage des **bases du roleplay** ainsi que des **notions basiques** du CSRSI.\n\n" +
            ":pushpin:  Voici le **sommaire** :\n\n" +
            "- :small_orange_diamond: Qu’est-ce qu’un semi-serious roleplay ? (**Page 1/5**)\n\n" +
            "- :small_orange_diamond: Les principes de base du roleplay (**Page 2/5**)\n\n" +
            "- :small_orange_diamond: Qu’est-ce que le CSRSI ? (**Page 3/5**)\n\n" +
            "- :small_orange_diamond: Départements et hiérarchie au sein du CSRSI (**Page 4/5**)\n\n" +
            "- :small_orange_diamond: Prochaines étapes (**Page 5/5**)\n\n" +
            "-# :pen_ballpoint: Tu as désormais la possibilité d'**accéder au serveur** et de **supprimer le tutoriel**. Fais le bon choix ! Tu auras toujours la possibilité de recommencer en ouvrant un <#1399745530346864681>."

        );

    const SuivantBtn = new ButtonBuilder().setCustomId("VersPage1Novice").setLabel("Suivant").setStyle(ButtonStyle.Success);
    const AccederBtn = new ButtonBuilder().setCustomId("AccederServeur").setLabel("Accéder au serveur").setStyle(ButtonStyle.Success);
    const PasserBtn = new ButtonBuilder().setCustomId("Passer").setLabel("Supprimer le salon").setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(SuivantBtn, AccederBtn, PasserBtn);

    return { embeds: [tutorielEmbed], components: [row] };
}


export function getTutorielPage0Avance() {
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#007baf")
        .setTitle("📘 Tutoriel avancé")
        .setAuthor({ name: "Sommaire" })
        .setFooter({ text: "Direction du CSRSI - Page 0/5", iconURL: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68bca842&is=68bb56c2&hm=fcf1baf5c6c9b3dc2abf4cbc546cece7a0b7d76e14edddb4cb5d1c593f247a61&" })
        .setDescription(
            "> Ce tutoriel vous rappellera les **fondamentaux du roleplay** et vous apprendra les **bases du CSRSI**, ainsi que des notions **plus avancées**.\n\n" +
            ":pushpin:  Voici le **sommaire** :\n\n" +
            "- :small_orange_diamond: Les principes de base du roleplay (**Page 1/5**)\n\n" +
            "- :small_orange_diamond: Qu’est-ce que le CSRSI ? (**Page 2/5**)\n\n" +
            "- :small_orange_diamond: Départements et hiérarchie au sein du CSRSI (**Page 3/5**)\n\n" +
            "- :small_orange_diamond: Notions avancées du CSRSI (**Page 4/5**)\n\n" +
            "- :small_orange_diamond: Prochaines étapes (**Page 5/5**)\n\n" +
            "-# :pen_ballpoint: Tu as désormais la possibilité d'**accéder au serveur** et de **supprimer le tutoriel**. Fais le bon choix ! Tu auras toujours la possibilité de recommencer en ouvrant un <#1399745530346864681> ."
        );

    const SuivantBtn = new ButtonBuilder().setCustomId("VersPage1Avance").setLabel("Suivant").setStyle(ButtonStyle.Success);
    const AccederBtn = new ButtonBuilder().setCustomId("AccederServeur").setLabel("Accéder au serveur").setStyle(ButtonStyle.Success);
    const PasserBtn = new ButtonBuilder().setCustomId("Passer").setLabel("Supprimer le salon").setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(SuivantBtn, AccederBtn, PasserBtn);

    return { embeds: [tutorielEmbed], components: [row] };
}

export function getTutorielPage0Expert() {
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#720000")
        .setTitle("📕 Tutoriel expert")
        .setAuthor({ name: "Sommaire" })
        .setFooter({ text: "Direction du CSRSI - Page 0/6", iconURL: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68bca842&is=68bb56c2&hm=fcf1baf5c6c9b3dc2abf4cbc546cece7a0b7d76e14edddb4cb5d1c593f247a61&" })
        .setDescription(
            "> Ce tutoriel vous permettra d'apprendre les **fondamentaux du CSRSI** ainsi que des notions plus avancées, telles que les **méthodes de formation et de recrutement**.\n\n" +
            ":pushpin:  Voici le **sommaire** :\n\n" +
            "- :small_orange_diamond: Qu’est-ce que le CSRSI ? (**Page 1/6**)\n\n" +
            "- :small_orange_diamond: Départements et hiérarchie au sein du CSRSI (**Page 2/6**)\n\n" +
            "- :small_orange_diamond: Notions avancées du CSRSI (**Page 3/6**)\n\n" +
            "- :small_orange_diamond: Fonctionnement administratif du CSRSI (**Page 4/6**)\n\n" +
            "- :small_orange_diamond: Méthodes de formation et de recrutement (**Page 5/6**)\n\n" +
            "- :small_orange_diamond: Prochaines étapes (**Page 6/6**)\n\n" +
            "-# :pen_ballpoint: Tu as désormais la possibilité d'**accéder au serveur** et de **supprimer le tutoriel**. Fais le bon choix ! Tu auras toujours la possibilité de recommencer en ouvrant un <#1399745530346864681> ."
        );

    const SuivantBtn = new ButtonBuilder().setCustomId("VersPage1Expert").setLabel("Suivant").setStyle(ButtonStyle.Success);
    const AccederBtn = new ButtonBuilder().setCustomId("AccederServeur").setLabel("Accéder au serveur").setStyle(ButtonStyle.Success);
    const PasserBtn = new ButtonBuilder().setCustomId("Passer").setLabel("Supprimer le salon").setStyle(ButtonStyle.Danger);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(SuivantBtn, AccederBtn, PasserBtn);

    return { embeds: [tutorielEmbed], components: [row] };
}


// PAGE 1


export function getTutorielPage1Novice() {
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#119b33")
        .setTitle("📗 Tutoriel novice")
        .setAuthor({ name: "Qu’est-ce qu’un semi-serious roleplay ?" })
        .setFooter({ text: "Direction du CSRSI - Page 1/5", iconURL: "https://cdn.discordapp.com/attachments/1283424030128476362/1409470301250654238/image.png?ex=68bca842&is=68bb56c2&hm=fcf1baf5c6c9b3dc2abf4cbc546cece7a0b7d76e14edddb4cb5d1c593f247a61&" })
        .setDescription(
            "> Dans cette partie, tu vas découvrir ce qu’est le **semi serious-RP** et en quoi il est différent d’un *roleplay classique* ou d’un *serious-roleplay*.\n\n" +
            "## 🎀 Qu'est-ce que c'est ?\n\n" +
            ":small_orange_diamond: Tout comme un roleplay basique, le semi S-RP **simule la réalité** : douleur, peur, hiérarchie…\n\n" +
            ":small_orange_diamond: Comme le CSRSI est une **organisation militaire et de renseignement**, ces règles sont au cœur du jeu.\n\n" +
            ":small_orange_diamond: Enfin, le cœur du projet repose sur les **rôles à XP et à whitelist (WL)**, offrant à la fois une **liberté de jeu** et un **respect strict** des règles hiérarchiques et réalistes.\n\n" +
            "## 🎈 Quelles différences ?\n\n" +
            "🟢  **RP**\n\n" +
            "- Liberté totale, règles souples\n" +
            "- Tous les rôles accessibles\n" +
            "- Conséquences réalistes quasi absentes ||(**ex :** Brookhaven)||\n\n" +
            "🟠  **Semi serious-RP**\n\n" +
            "- Mélange liberté / règles\n" +
            "- Rôles via XP ou whitelist\n" +
            "- Conséquences réalistes modérées\n\n" +
            "> 📗 Se sont les joueurs qui définissent le roleplay, et non l'inverse. Chaque action a une **répercussion sur le jeu**.\n\n" +
            "🔴  **Serious-RP**\n\n" +
            "- Hiérarchie stricte\n" +
            "- Rôles réservés via whitelist\n" +
            "- Conséquences réalistes importantes"
        );

    const SuivantBtn = new ButtonBuilder()
        .setCustomId("VersPage2Novice")
        .setLabel("Suivant")
        .setStyle(ButtonStyle.Success);

    const row = new ActionRowBuilder<ButtonBuilder>().addComponents(SuivantBtn);

    return { embeds: [tutorielEmbed], components: [row] };
}







export function getTutorielPasse(){
    const tutorielEmbed = new EmbedBuilder()
        .setColor("#850d02")
        .setTitle("📕 Tutoriel passé")
        .setFooter({
            text: "Direction du CSRSI",
            iconURL:
                "https://cdn.discordapp.com/attachments/1398300917823963261/1398551111287181454/CSRSI.png?ex=6885c5b8&is=68847438&hm=9bbf258cfda04827539cdc51565b5921faa3c3f8ba534cd4b55a04fe7bd5a512&",
        })
        .setDescription(
            `:ribbon: Tu as choisi de passer le tutoriel ! 

> Tu pourras le reprendre plus tard en ouvrant un ticket via le salon <#1399745530346864681>.  

Le salon sera automatiquement fermé dans **2 minutes**, n'hésite pas à relire.
`
        );
    return { embeds: [tutorielEmbed] };
}

export function getAccesServeur() {
    const accesEmbed = new EmbedBuilder()
        .setColor("#12e700")
        .setTitle("✅ Accès au serveur")
        .setDescription(
            ":small_orange_diamond: Tu as désormais accès à l'ensemble des **salons et catégories** du CSRSI ! " +
            "Tu es maintenant un <@&1398973780335919167> à part entière 😁\n\n" +
            "> ❓ Si tu souhaites **changer de niveau** (novice, avancé ou expert), ouvre un <#1399745530346864681>.\n\n" +
            "-# 📕 Tu as évidemment toujours la possibilité de **continuer** le tutoriel !"
        )
        .setFooter({ text: "CSRSI Commnauté" });

    return { embeds: [accesEmbed]};
}
