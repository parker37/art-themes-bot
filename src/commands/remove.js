module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the remove command!');
    },
    alias: ['r'],
    expectedArgs: '<@user>',
    minArgs: 1,
    maxArgs: 1
};