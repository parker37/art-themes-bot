module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the Events command!');
    },
    alias: [],
    expectedArgs: '<@user>',
    minArgs: 0,
    maxArgs: 1
}