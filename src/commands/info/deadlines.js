module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the deadline command!');
    },
    alias: ['deadline'],
    expectedArgs: '',
    minArgs: 0,
    maxArgs: 0
};