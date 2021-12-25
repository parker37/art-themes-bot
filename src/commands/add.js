module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the add command!');
    },
    alias: ['a'],
    expectedArgs: '<@user>',
    minArgs: 1,
    maxArgs: 1
};