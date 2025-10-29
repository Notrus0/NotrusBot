const { REST, Routes } = require('discord.js');

(async () => {
  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_BOT_TOKEN);

  try {
    console.log('🧹 Eliminando comandos globales...');
    await rest.put(
      Routes.applicationCommands('1432308330617110621'),
      { body: [] }
    );
    console.log('✅ Comandos globales eliminados.');
  } catch (error) {
    console.error('❌ Error eliminando comandos globales:', error);
  }
})();

