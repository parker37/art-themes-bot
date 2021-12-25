module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the join command!');
    },
    alias: ['j'],
    expectedArgs: '',
    minArgs: 0,
    maxArgs: 0
}