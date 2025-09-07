import * as dotenv from "dotenv"
import {Client, Collection, GatewayIntentBits} from "discord.js";
import {readdirSync} from "fs";
import {join} from "path";
import {SlashCommand} from "./types";

dotenv.config()

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMessageReactions
    ]
});

client.slashCommands = new Collection<string, SlashCommand>()

const handlersDirs = join(__dirname, "./handlers")

readdirSync(handlersDirs).forEach(file => {

    if (!file.endsWith(".js")) return;

    const mod = require(`${handlersDirs}/${file}`);
    const fn = (typeof mod === "function") ? mod : (typeof mod?.default === "function" ? mod.default : null);

    if (fn) {
        fn(client);
    } else {
        console.warn(`⚠️  Le module ${file} n'exporte pas une fonction, ignoré.`);
    }
})

client.login(process.env.TOKEN);