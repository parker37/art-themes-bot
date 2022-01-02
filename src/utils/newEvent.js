module.exports = async (client, message, eventArtists, mongoClient) => {
    //const scheduleEvent = require('../models/event');
    const eventDB = await mongoClient.db('eventDB');
    const events = await eventDB.collection('Events');



    let embed = await client.utils.get('discordEmbed')('New Art Event!', 'An Art Challenge is about to start! The Challenge will begin in 30 seconds.\n*React with \'✏️, 🖌, or 🖋\' to join!*');
    embed.content = '<@&926950145810112543>';

    let msg = await message.channel.send(embed);
    await msg.react('✏️');
    await msg.react('🖌');
    await msg.react('🖋');

    function filter(reaction, user) {
        if (!user.bot && (reaction.emoji.name || reaction.emoji.name == '🖌' || reaction.emoji.name == '🖋')) {
            return true;
        }
        return false
    }

    let reacts = await msg.awaitReactions({filter, max: 50, timeout: 30 * 1000, idle: 10 * 1000, errors: ['time']}).catch(() => {
        console.log("Failed to collect join reacts");
    });

    reacts.forEach(element => {
        element.users.cache.forEach(user => {
            if(!eventArtists.artists.includes(user.id) && !user.bot) {
                eventArtists.artists.push(user.id);
            }
        });
    });

    await msg.delete();
    let listUsers = '';
    eventArtists.artists.forEach(user => listUsers+= '\n`+` <@' + user + '>');
    embed = await client.utils.get('discordEmbed')('🖌New Art Prompt Event🎨', 'An Art Challenge has been started with following artists: \n' + listUsers);

    embed.content = '<@&926950145810112543>';
    message.channel.send(embed);




    events.insertOne(eventArtists);
    let query = {};
};