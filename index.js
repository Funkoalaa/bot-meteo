const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const cron = require('node-cron');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const weatherData = [
  {
    name: "☀️ Soleil — Journée lumineuse sur Jorvik",
    descriptions: [
      "☀️ Le soleil se lève lentement au-dessus de Jorvik, baignant les plaines d’une lumière douce.",
      "☀️ La lumière dorée enveloppe l’île et réchauffe l’air encore frais.",
      "☀️ Sous un ciel parfaitement clair, Jorvik semble respirer plus lentement."
    ],
    temperature: "23°C",
    humidity: "40 %",
    feeling: "Doux et agréable, air léger",
    color: "#FDB813"
  },
  {
    name: "🌧️ Pluie — Douceur et réconfort",
    descriptions: [
      "🌧️ La pluie tombe lentement sur Jorvik.",
      "🌧️ Une odeur de terre humide envahit l’air.",
      "🌧️ À l’abri, le café devient un refuge chaleureux."
    ],
    temperature: "15°C",
    humidity: "85 %",
    feeling: "Frais et humide",
    color: "#5DADE2"
  },
  {
    name: "❄️ Froid / Neige — Silence hivernal",
    descriptions: [
      "❄️ La neige tombe doucement sur Jorvik.",
      "❄️ Le froid est mordant et l’air cristallin.",
      "❄️ À l’intérieur, le café devient un cocon."
    ],
    temperature: "-1°C",
    humidity: "70 %",
    feeling: "Glacial",
    color: "#AED6F1"
  }
];

client.once('ready', () => {
  console.log(`Connecté en tant que ${client.user.tag}`);

  // Tous les jours à 9h (heure Railway = UTC ⚠️)
  cron.schedule('45 14 * * *', async () => {

    try {
      const channel = await client.channels.fetch(process.env.CHANNEL_ID);
      if (!channel) return;

      const randomWeather = weatherData[Math.floor(Math.random() * weatherData.length)];
      const randomDescription = randomWeather.descriptions[Math.floor(Math.random() * randomWeather.descriptions.length)];

      const embed = new EmbedBuilder()
        .setTitle(randomWeather.name)
        .setDescription(randomDescription)
        .addFields(
          { name: "🌡️ Température", value: randomWeather.temperature, inline: true },
          { name: "💧 Humidité", value: randomWeather.humidity, inline: true },
          { name: "🌬️ Ressenti", value: randomWeather.feeling }
        )
        .setColor(randomWeather.color)
        .setFooter({ text: "🌿 Météo quotidienne de Jorvik" })
        .setTimestamp();

      channel.send({ embeds: [embed] });

    } catch (error) {
      console.error("Erreur météo :", error);
    }

  });

});

client.login(process.env.TOKEN);


