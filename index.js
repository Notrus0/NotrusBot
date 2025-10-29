const { Client, GatewayIntentBits, REST, Routes, SlashCommandBuilder } = require('discord.js');

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

const commands = [
  new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Responde con Pong! y muestra la latencia del bot'),
  
  new SlashCommandBuilder()
    .setName('hello')
    .setDescription('Saluda al usuario')
    .addStringOption(option =>
      option.setName('nombre')
        .setDescription('Tu nombre (opcional)')
        .setRequired(false)),
  
  new SlashCommandBuilder()
    .setName('info')
    .setDescription('Información sobre el bot y la insignia Active Developer')
].map(command => command.toJSON());

(async () => {
  const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_BOT_TOKEN);

  try {
    console.log('🧹 Eliminando comandos globales...');
    await rest.put(
      Routes.applicationCommands('1432308330617110621'), //
      { body: [] }
    );
    console.log('✅ Comandos globales eliminados.');
  } catch (error) {
    console.error('❌ Error eliminando comandos globales:', error);
  }
})();
client.once('ready', async () => {
  console.log(`✅ Bot conectado como ${client.user.tag}`);
  console.log(`📊 Activo en ${client.guilds.cache.size} servidor(es)`);
  
  try {
    console.log('🔄 Registrando comandos slash...');
    
    const rest = new REST({ version: '10' }).setToken(process.env.DISCORD_BOT_TOKEN);
    
    const GUILD_ID = '1428843173937025167';

await rest.put(
Routes.applicationGuildCommands(client.user.id, GUILD_ID),
{ body: commands }
);
    
    console.log('✅ Comandos slash registrados exitosamente!');
    console.log('📝 Comandos disponibles: /ping, /hello, /info');
    console.log('\n🎯 Para obtener la insignia Active Developer:');
    console.log('   1. Usa estos comandos en tu servidor de Discord');
    console.log('   2. Espera 24 horas de actividad');
    console.log('   3. Visita: https://discord.com/developers/active-developer');
  } catch (error) {
    console.error('❌ Error registrando comandos:', error);
  }
});

client.on('interactionCreate', async interaction => {
  if (!interaction.isChatInputCommand()) return;

  const { commandName } = interaction;

  try {
    if (commandName === 'ping') {
      const sent = await interaction.reply({ 
        content: '🏓 Calculando latencia...', 
        fetchReply: true 
      });
      const latency = sent.createdTimestamp - interaction.createdTimestamp;
      const apiLatency = Math.round(client.ws.ping);
      
      await interaction.editReply(
        `🏓 **Pong!**\n` +
        `📡 Latencia: ${latency}ms\n` +
        `💓 API Latency: ${apiLatency}ms`
      );
    }
    
    else if (commandName === 'hello') {
      const nombre = interaction.options.getString('nombre');
      if (nombre) {
        await interaction.reply(`👋 ¡Hola, **${nombre}**! ¿Cómo estás?`);
      } else {
        await interaction.reply(`👋 ¡Hola, **${interaction.user.username}**! ¿Cómo estás?`);
      }
    }
    
    else if (commandName === 'info') {
      const embed = {
        color: 0x5865F2,
        title: '🤖 Bot para Active Developer Badge',
        description: 'Este bot te ayuda a obtener la insignia de Active Developer de Discord.',
        fields: [
          {
            name: '📋 Comandos Disponibles',
            value: '`/ping` - Verifica la latencia del bot\n' +
                   '`/hello` - Recibe un saludo personalizado\n' +
                   '`/info` - Muestra esta información'
          },
          {
            name: '🎯 Cómo obtener la insignia',
            value: '1. Invita este bot a tu servidor\n' +
                   '2. Usa los comandos slash regularmente\n' +
                   '3. Espera 24 horas de actividad\n' +
                   '4. Solicita la insignia en el [Portal de Desarrolladores](https://discord.com/developers/active-developer)'
          },
          {
            name: '💡 Requisitos',
            value: '• El bot debe tener comandos slash activos\n' +
                   '• Los comandos deben usarse en al menos 1 servidor\n' +
                   '• Debes ser el propietario de la aplicación del bot'
          }
        ],
        footer: {
          text: 'Creado con discord.js v14 en Replit'
        },
        timestamp: new Date().toISOString()
      };
      
      await interaction.reply({ embeds: [embed] });
    }
  } catch (error) {
    console.error('Error manejando comando:', error);
    if (!interaction.replied && !interaction.deferred) {
      await interaction.reply({ 
        content: '❌ Ocurrió un error al ejecutar el comando.', 
        ephemeral: true 
      });
    }
  }
});

client.on('error', error => {
  console.error('❌ Error del cliente Discord:', error);
});

if (!process.env.DISCORD_BOT_TOKEN) {
  console.error('❌ ERROR: No se encontró DISCORD_BOT_TOKEN en las variables de entorno.');
  console.log('📝 Asegúrate de que la integración de Discord esté configurada correctamente.');
  process.exit(1);
}

client.login(process.env.DISCORD_BOT_TOKEN);
