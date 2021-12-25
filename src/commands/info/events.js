module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the Events command!');
    },
    aliases: [],
    expectedArgs: '<@user>',
    minArgs: 0,
    maxArgs: 1
}