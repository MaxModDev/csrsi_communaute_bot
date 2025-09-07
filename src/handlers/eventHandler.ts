import {Client} from "discord.js";
import {join} from "path";
import {readdirSync} from "fs";
import {BotEvent} from "../types";

module.exports = (client: Client) => {
    const eventDir = join(__dirname, "../events");

    readdirSync(eventDir).forEach(file => {
        if (!file.endsWith(".js")) return;

        const imported = require(`${eventDir}/${file}`);
        const event: BotEvent = imported.default ?? imported.event;

        if (event.once) {
            client.once(event.name, (...args) => event.execute(...args));
        } else {
            client.on(event.name, (...args) => event.execute(...args));
        }

        console.log(`L'évènement ${event.name} est chargé.`)
    });
};