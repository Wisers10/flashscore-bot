// =========================
// 🤖 index.js
// =========================
const { Client, GatewayIntentBits } = require("discord.js");
const cron = require("node-cron");
require("dotenv").config();

const { getGames } = require("./api");
const { filterGames } = require("./filters");
const { formatGames, getToday } = require("./utils");

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.once("ready", () => {
  console.log(`Bot online como ${client.user.tag}`);
});

// 📩 Comando manual
client.on("messageCreate", async (message) => {
  if (message.content === "!jogos") {
    const date = getToday();
    const games = await getGames(date);
    const filtered = filterGames(games);

    message.channel.send(formatGames(filtered));
  }
});

// ⏰ Envio automático todos os dias às 9h
cron.schedule("0 9 * * *", async () => {
  const channel = await client.channels.fetch(process.env.CHANNEL_ID);

  const date = getToday();
  const games = await getGames(date);
  const filtered = filterGames(games);

  channel.send("📅 Jogos de hoje:\n" + formatGames(filtered));
});

client.login(process.env.DISCORD_TOKEN);
