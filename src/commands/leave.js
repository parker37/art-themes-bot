module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the leave command!');
    },
    aliases: ['l'],
    expectedArgs: '',
    minArgs: 0,
    maxArgs: 0
}