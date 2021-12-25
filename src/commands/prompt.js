module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the prompt command!');
    },
    alias: [],
    expectedArgs: '<main/side/solo>',
    minArgs: 0,
    maxArgs: 1
}