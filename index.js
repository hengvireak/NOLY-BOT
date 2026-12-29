
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers
  ]
});

// CHANGE THESE SETTINGS
const TOKEN = process.env.DISCORD_TOKEN;
const WELCOME_CHANNEL_ID = 'YOUR_WELCOME_CHANNEL_ID';
const AUTO_ROLE_ID = 'YOUR_AUTO_ROLE_ID';

client.once('ready', () => {
  console.log(`${client.user.tag} is online!`);
});

// WELCOME + AUTO ROLE
client.on('guildMemberAdd', async (member) => {
  try {
    // AUTO ROLE
    const role = member.guild.roles.cache.get(AUTO_ROLE_ID);

    if (role) {
      await member.roles.add(role);
    }

    // WELCOME MESSAGE
    const channel = member.guild.channels.cache.get(WELCOME_CHANNEL_ID);

    if (channel) {
      const embed = new EmbedBuilder()
        .setColor('#168BFF')
        .setTitle('Welcome to the Server!')
        .setDescription(
          `Hello ${member}, welcome to **${member.guild.name}**!\n\nWe're happy to have you here. Enjoy your stay!`
        )
        .setThumbnail(member.user.displayAvatarURL())
        .setFooter({ text: 'NOLY BOT • Welcome System' })
        .setTimestamp();

      await channel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.error('Welcome/Auto Role error:', error);
  }
});

client.login(TOKEN);
