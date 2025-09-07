import {Client, REST, Routes} from "discord.js";
import {join} from "path";
import {readdirSync} from "fs";
import {SlashCommand} from "../types";

module.exports = async (client: Client) => {
    const body = []
    let slashCommandsDir = join(__dirname, "../slashCommands")

    const files = readdirSync(slashCommandsDir);
    console.log("Fichiers trouvés dans slashCommands :", files);

    files.forEach(file => {
        if (!file.endsWith(".js")) return;

        try {
            const commandModule = require(`${slashCommandsDir}/${file}`);
            // Gérer à la fois les exports ES6 et CommonJS
            const command: SlashCommand = commandModule.command || commandModule.default || commandModule;

            if (!command) {
                console.warn(`⚠️  Aucune commande trouvée dans ${file}`);
                console.log("Contenu du module:", Object.keys(commandModule));
                return;
            }

            if (!command.data || !command.name) {
                console.warn(`⚠️  Structure de commande invalide dans ${file}`);
                return;
            }

            console.log(`✅ Commande chargée: ${command.name}`);

            body.push(command.data.toJSON());
            client.slashCommands.set(command.name, command);
        } catch (error) {
            console.error(`❌ Erreur lors du chargement de ${file}:`, error);
        }
    })

    const rest = new REST({version: "10"}).setToken(process.env.TOKEN!);

    try {
        await rest.put(Routes.applicationCommands(process.env.CLIENT_ID!), {body: body});
        console.log(`🚀 ${body.length} commandes slash enregistrées avec succès!`);
    } catch (err) {
        console.error("❌ Erreur lors de l'enregistrement des commandes:", err);
    }
}