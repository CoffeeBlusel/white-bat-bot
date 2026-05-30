const { REST, Routes } = require('discord.js');
const { client_id, guild_id, discord_token } = require('./config.json');
const fs = require('node:fs');
const path = require('node:path');

const commands = [];

// commands folder
const foldersPath = path.join(__dirname, 'src/commands');
const commandFolders = fs.readdirSync(foldersPath);

// scan folders
for (const folder of commandFolders) {
	const commandsPath = path.join(foldersPath, folder);

	// skip if not a folder
	if (!fs.lstatSync(commandsPath).isDirectory()) continue;

	const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

	for (const file of commandFiles) {
		const filePath = path.join(commandsPath, file);

		try {
			const command = require(filePath);

			// HARD SAFETY CHECKS
			if (!command) {
				console.log(`[ERROR] Empty export: ${filePath}`);
				continue;
			}

			if (!command.data) {
				console.log(`[ERROR] Missing "data": ${filePath}`);
				continue;
			}

			if (typeof command.data.toJSON !== 'function') {
				console.log(`[ERROR] Invalid SlashCommandBuilder (no toJSON): ${filePath}`);
				continue;
			}

			if (!command.execute) {
				console.log(`[WARNING] Missing "execute": ${filePath}`);
			}

			commands.push(command.data.toJSON());
			console.log(`[OK] Loaded command: ${filePath}`);

		} catch (err) {
			console.log(`[FATAL] Failed loading file: ${filePath}`);
			console.error(err);
		}
	}
}

// REST setup
const rest = new REST({ version: '10' }).setToken(discord_token);

// deploy
(async () => {
	try {
		console.log(`Deploying ${commands.length} slash commands...`);

		const data = await rest.put(
			Routes.applicationGuildCommands(client_id, guild_id),
			{ body: commands }
		);

		console.log(`Successfully deployed ${data.length} commands.`);
	} catch (error) {
		console.error('[DEPLOY ERROR]', error);
	}
})();