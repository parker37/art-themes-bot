module.exports = {
    run: async (client, message, cmdArgs) => {
        
        if (!cmdArgs) {
            client.utils.newPrompt(client, message)
        } else if (cmdArgs[0] === 'main' || cmdArgs[0] === 'side' || cmdArgs[0] === 'solo') {
            
        }
        
    },
    alias: [],
    expectedArgs: '<main/side/solo>',
    minArgs: 0,
    maxArgs: 1
}