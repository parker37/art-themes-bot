module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the submit command!');
    },
    aliases: [],
    expectedArgs: '',
    minArgs: 0,
    maxArgs: 0
}
