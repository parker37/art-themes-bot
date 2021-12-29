module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the remove command!');
    },
    aliases: ['r'],
    expectedArgs: '<@user/event name>',
    minArgs: 1,
    maxArgs: 1
};