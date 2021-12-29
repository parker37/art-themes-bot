const scheduleEvent = require('../models/event');
const eventDets = require('../Data/promptInfo.js');
const mongoose = require('mongoose');
const momentTimezone = require('moment-timezone');

let eventType;
let eventDetails = {
    eventName: '',
    promptMode: '',
    promptTheme: '',
    descType: '',
    chalType: '',
    dlCheck: '',
    deadline: '',
};
let dateCreated;
//declaration of variables to be stored in the event schedule model DB



async function getPromptDet(client, message, prmt) {

    let embed = await client.utils.get('discordEmbed')(prmt.title, prmt.desc, prmt.field, prmt.thumbnailURL, prmt.imageURL).catch(() => console.log("Can't send prompt choices"));
    // gets embed format to send to the server channel

    let msg = await message.channel.send(embed);
    // sends an embed message to the server channel to get the Prompt Type from
    // the event starter (ES)

    Object.keys(prmt["emojis"]).forEach( (val) => {
        msg.react(val).catch(() => console.log("Can't react"));
    });
    // reacts all the emoji options the ES can choose from


    const filter = (reaction, user) => {
        return (user.id) === (message.author.id);
    };
    // filters through received message reactions and returns the reactions that
    // are sent only by the user who sent the command to start an event (Event Starter / ES)

    let reaction = await msg.awaitReactions({ filter, max: 1, time: (20 * 1000), errors: ['time'] })
        // waits for the ES's reaction, given 1 react and 30 secs
    .catch((err) => {
        msgDesc = 'I didn\'t receive a reaction! If you would like to get a prompt, please reenter the command!';
        msg.delete().catch(() => console.log('Unable to delete message.1'));

        return client.utils.get('discordEmbed')(prmt.title, msgDesc, null, null, null, '#ff0000')
        .then((embed) => {
            message.channel.send(embed).catch(() => {
                return console.log("Couldn't send fail message to user");
            });
            console.log('Event Starter didn\'t choose a reaction.');
            //tells ES and logs if they didnt reacted in time

            return null;
        }).catch(() => {
            return console.log("Couldn't make embed");
        });
    });

    if (reaction === null) {
        return reaction;
    }

    let emoji = false;
    let emojiIndex;
    Object.keys(prmt.emojis).forEach( (val, index) => {
        if(reaction && val === reaction.at(0).emoji.name) {
            emoji = true;
            emojiIndex = index;
            //check if the first received reaction is one of the choice
        }
    });

    if (emoji) {
    // checks the returned value of emoji from line 47

        emoji = await reaction.at(0).emoji.name;
        // if true take that emoji name in
        msgDesc = `*You chose ${prmt.emojis[emoji]}.*`;
        if (prmt === eventDets.prmtConfirm) msgDesc = `Here are the details for this ${prmt.emojis[emoji]}`;
        await msg.delete().catch(() => console.log('Unable to delete message.2'));
        // deletes old message

        let prmtField = [prmt.field[emojiIndex]];
        if (prmt === eventDets.prmtConfirm) {
            prmtField = prmt.field;
        }

        embed = await client.utils.get('discordEmbed')(prmt.title, msgDesc, prmtField, null, null);

        message.channel.send(embed);
        // tells the user what they chose
        return [emoji,emojiIndex];
        // returns the name of the emoji


    } else {
        msgDesc = 'Please react with one of the *displayed* emojis';
        await msg.delete().catch(() => console.log('Unable to delete message.3'));
        embed = await client.utils.get('discordEmbed')(prmt.title, msgDesc, null, null, null, '#ff0000');
        message.channel.send(embed);

        return await getPromptDet(client, message, prmt);
        //notifies ES if they reacted with an emoji that's not a choice
    }
}


async function getReplyMsg(client, message, prmt, retry=null) {

    if(!retry) {
        let replyMsgEmbed = await client.utils.get('discordEmbed')(prmt.title, prmt.desc, prmt.field)
        .catch(() => console.log("Can't create msg reply embed"));

        let replyMsg = await message.channel.send(replyMsgEmbed)
        .catch(() => console.log("Can't send msg reply embed message"));
    }

    const filter = m => m.author.id === message.author.id;
    let replyCollection = await message.channel.awaitMessages({ filter, max: 1, time: 30 * 1000, errors: ['time'] })
    .catch(() => console.log("Timeout or Error in awaitMessages method"));

    if(prmt === eventDets.deadline) {
        let deadlineArray = replyCollection.first().content.trim().split("/")
        console.log(deadlineArray);

        try{
            let x = Number(deadlineArray[0]) +3;
            x = Number(deadlineArray[1]) +3;
            x = Number(deadlineArray[2]) +3;
        } catch {
            let desc = 'You have entered an non number date format. Use the format provided:';

            replyMsgEmbed = await client.utils.get('discordEmbed')(prmt.title, desc, prmt.field)
            .catch(() => console.log('Unable to create date error embed'));

            replyMsg = await message.channel.send(replyMsgEmbed).catch(() => console.log('Unable to send date error embed'));

            return await getReplyMsg(client, message, prmt, replyMsg)
        }

        if (replyCollection.first().content.length !== 10 || deadlineArray.length !== 3 || Number(deadlineArray[0]) < 1 || Number(deadlineArray[0]) > 12 || Number(deadlineArray[1]) < 1 || Number(deadlineArray[1]) > 31) {
            //checks to see if user enter a valid date
            let desc = 'You have entered an incorrect date format. Use the format provided:';

            replyMsgEmbed = await client.utils.get('discordEmbed')(prmt.title, desc, prmt.field)
            .catch(() => console.log('Unable to create date error embed'));

            replyMsg = await message.channel.send(replyMsgEmbed).catch(() => console.log('Unable to send date error embed'));

            return await getReplyMsg(client, message, prmt, replyMsg)
        }

        let currDay =  new Date().getDate(); //next 3
        let currMonth = new Date().getMonth() + 1;
        let currYear = new Date().getFullYear();

        if (Number(deadlineArray[2]) < currYear || (Number(deadlineArray[0]) < currMonth && currYear === Number(deadlineArray[2])) || ((Number(deadlineArray[1])) < currDay && currMonth === Number(deadlineArray[0]))) {
            let desc = 'You entered a deadline on a day in the past. Please enter a deadline on a day in the future using this format:';

            replyMsgEmbed = await client.utils.get('discordEmbed')(prmt.title, desc, prmt.field)
            .catch(() => console.log('Unable to create date error embed'));

            replyMsg = await message.channel.send(replyMsgEmbed).catch(() => console.log('Unable to send date error embed'));

            return await getReplyMsg(client, message, prmt, replyMsg)

        }
    }

    await replyCollection.first().react('✔️'); //
    return await replyCollection.first().content; //
}


module.exports = {
    run: async (client, message, cmdArgs) => {
        eventDets.prmtConfirm.field= [];
        if (cmdArgs.length !== 0) {
            switch(cmdArgs[0]) {
                case 'solo':
                    eventType = 'solo';
                    break;
                case 'main':
                    eventType = 'main';
                    break;
                case 'side':
                    eventType = 'side';
                    break;
                default:
                    return message.channel.send('You did not enter a valid event type.');
            }
        } else {
            eventType = 'solo';
        }
        // This code block checks to make sure the user has inputted the correct event type
        // and sets that input to the eventType variable

        for (let i = 0; i <= Object.keys(eventDets).length - 1; i++) {
            // Loops through the prompt info to send the ES the list of choices for them
            // to choose and sets their choices in the eventDetails object

            if(Object.values(eventDets)[i]['restrict']) {
            // checks if there is a restrict property on the object
                let restricted = false;
                Object.values(eventDets)[i]['restrict'].forEach((val) => {
                    if(val === eventType) restricted = true;
                });
                //if so it will compare the property's values to the user inputted event
                //type to see if the event type is restricted from this event detail

                if(restricted) continue;
                // skips to next event detail if previous comment is true
            }

            if(Object.values(eventDets)[i].emojis) {
                //checks if event type/question uses emojis as received responses
                if (i === 2 && eventDetails.promptMode !== 'character') {
                //checks to see if the prompt mode is not character on the 3rd element of promptInfo
                    continue;
                    //if it's not it skips to the next details
                } else if (i === 5) {
                    //at 6th element of promptInfo
                    let emoji = await getPromptDet(client, message, Object.values(eventDets)[i]);
                    //calls getPromptDet func passing in message and the 6th promptInfo's element's
                    // object
                    if (emoji === null) {
                    // if returned emoji is null this ends the command
                        return;
                    } else if (emoji[0] !== '✔️') {
                    // if returned emoji is not yes emoji, it skips the next promptInfo element(deadline)
                        i++;
                    }
                    continue;

                } else if (i === 7) {
                // at 8th element (last/confirm)
                    let emoji = await getPromptDet(client, message, Object.values(eventDets)[i]);
                    //calls getPromptDet func passing in message and the 8th promptInfo's element's
                    // object
                    if (emoji === null) {
                    // if returned emoji is null this ends the command
                        return;
                    } else if (emoji[0] === '❌') {
                    // if returned emoji is not deny emoji
                        i = 0;
                        eventDets.prmtConfirm.field = [];
                        continue;
                    // this restarts the for loop
                    } else if (emoji[0] === '✔️') {
                    // if returned emoji is not confirm emoji
                        i = 20;
                        break;
                    // this ends the for loop
                    }
                    break;
                }

                let dets = await getPromptDet(client, message, Object.values(eventDets)[i]);
                // calls getPromptDet func passing in the element at index i from promptInfo
                if(!dets) {
                //if return val is not truthy this ends the code
                    return;
                }


                eventDetails[Object.keys(eventDetails)[i]] = eventDets[Object.keys(eventDets)[i]].emojis[dets[0]];

                eventDets.prmtConfirm.field.push({
                    name: eventDets[Object.keys(eventDets)[i]].title
                        .substring(eventDets[Object.keys(eventDets)[i]].title.indexOf('a ') + 2),
                    value: `**${eventDets[Object.keys(eventDets)[i]].field[dets[1]]['name']}**`,
                    inline: true
                });

            } else {
                let reply = await getReplyMsg(client, message, Object.values(eventDets)[i]);

                if (reply === null) {
                    return;
                }

                eventDets.prmtConfirm.field.push({
                    name: eventDets[Object.keys(eventDets)[i]].title,
                    value: `*${reply}*`,
                    inline: true
                });

                if(i === 6) {
                    try {
                       reply = momentTimezone.tz(
                        `${reply} 12:00`,
                        'MM/DD/YYYY HH:mm',
                        'EST'
                        ).format();

                    } catch {
                        console.log('Couldn\'t format inputted date!');
                        return;
                    }
                }

                eventDetails[Object.keys(eventDetails)[i]] = reply;
            }

        }

        console.log(eventDetails);
        let { eventName, deadline } = eventDetails;
        delete eventDetails.eventName;
        delete eventDetails.deadline;
        delete eventDetails.dlCheck;

        let hour = new Date().getHours();
        let time = hour >= 12? 'PM' : 'AM';
        hour -= hour > 12? 12 : 0;

        dateCreated = `${Date().substring(4,15)} ${hour}:${new Date().getMinutes()} ${time} EST`;
        console.log(dateCreated);

        /*
        if (cmdArgs[0] === 'main' || cmdArgs[0] === 'side') {
            await new scheduleEvent({
                eventName,  // Check
                eventType, // Check
                eventDetails, // Check
                deadline, // Check
                dateCreated, // Check
                createdBy: message.author.id
            }).save();
        }
        */

    },
    aliases: [],
    expectedArgs: '<main/side/solo>',
    minArgs: 0,
    maxArgs: 1
}