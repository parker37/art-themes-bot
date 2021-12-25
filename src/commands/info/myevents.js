module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the My Events command!');
    },
    alias: [],
    expectedArgs: '',
    minArgs: 0,
    maxArgs: 0
}