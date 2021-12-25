module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the help command!');
    },
    alias: ['h'],
    expectedArgs: '<command name>',
    minArgs: 0,
    maxArgs: 1
}