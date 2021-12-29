module.exports = {
    run: async (client, message, cmdArgs) => {
        message.channel.send('I am the remove command!');
        //Removes an artist from an event
        switch(cmdArgs[0]) {
            case 'event':
                let eventNameList = []; // get a list of the event names from the DB
                let eventExists = eventNameList.includes(eventNameList);
                break;
            case '': //check if this is a user object
                break;
            default:
                break;
        }
    },
    aliases: ['r'],
    expectedArgs: '<@user/event> <event name>',
    minArgs: 1,
    maxArgs: 2
};