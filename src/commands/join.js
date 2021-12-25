module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the join command!');
    },
    aliases: ['j']
}