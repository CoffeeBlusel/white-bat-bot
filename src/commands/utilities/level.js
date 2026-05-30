const { SlashCommandBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName("leveling")
    .setDescription("Shows your level"),

  async execute(interaction) {
    await interaction.reply("Level system works!");
  }
};