module.exports = {
  name: 'setstatus',
  description: 'Sets the bot status',
  async execute(message, args) {
    const status = args.join(' ');
    if (!status) {
      return message.reply('Please provide a status message.');
    }

    try {
      await message.client.user.setActivity(status);
      message.reply(`Status set to: ${status}`);
    } catch (error) {
      console.error(error);
      message.reply('Failed to set status.');
    }
  }
};
