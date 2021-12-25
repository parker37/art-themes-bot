const mongoose = require("mongoose");
const uri = process.env.MONGODB_URI;
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
    .then((results) => console.log("Connected to DB"))
    .catch((dbError) => console.log(dbError));

const Discord = require("discord.js");
const intents = new Discord.Intents(32767);
const client = new Discord.Client({ intents });

require('dotenv').config();

const fs = require("fs").promises;
const path = require("path");
client.commands = new Map();



client.on("ready", () => console.log("Bot is online!"));

// add code to check the DB for scheduled events
// call end event announcement function if deadline passed
// otherwise call wait for event function

client.on('messageCreate', async function(message) {
    if(message.author.bot) return; // makes sure message isn't from a bot
    if(!message.content.startsWith(process.env.PREFIX)) return;
    // checks that message has the command prefix
    if(message.channelId !== process.env.CHANNEL_ID) return;
    // checks if the message was from the specific Nerdy Guild Channel

    let cmdArgs = message.content.substring(process.env.PREFIX.length).split(new RegExp(/\s+/));
    let cmdName = cmdArgs.shift();
    // gets command name and the following args, stored in an array, from user's message
    
    if(client.commands.get(cmdName)) { // checks to see if command exists
        if (client.commands.get(cmdName).minArgs <= cmdArgs.length && client.commands.get(cmdName).maxArgs >= cmdArgs.length) {
        // checks if correct number of args were enter   

            client.commands.get(cmdName).run(client, message, cmdArgs);
            // if command exists with # of args, this runs the command, passing in args

        } else {
            console.log(`You entered the command's format wrong.\nCorrect Format: ${process.env.PREFIX}${cmdName} ${client.commands.get(cmdName).expectedArgs}`);
            // if user doesnt have the correct # of args, this informs user of correct format
        }

    } else {
        console.log('Command Doesn\'t Exist!'); 
        // if command doesn't exist, this tells user that 
    }
});


client.login(process.env.TOKEN);




(async function registerCommands(dir = 'commands') {
    let files = await fs.readdir(path.join(__dirname, dir));

    for (let file of files) {
        let stat = await fs.lstat(path.join(__dirname,dir,file));

        if(stat.isDirectory()) {
            registerCommands(path.join(dir,file));

        } else if(file.endsWith('.js')) {
            let cmdName = file.substring(0, file.indexOf('.js'));
            let cmdModule = require(path.join(__dirname,dir,file));

            client.commands.set(cmdName, cmdModule);

            let { aliases } = cmdModule;
            if (aliases) {
                aliases.forEach(alias => client.commands.set(alias, cmdModule));
            }
            
        }
    }
    console.log(client.commands);
})();

(async function registerCommands(dir = 'utils') {
    let files = await fs.readdir(path.join(__dirname, dir));

    for (let file of files) {
        let stat = await fs.lstat(path.join(__dirname,dir,file));

        let utilName = file.substring(0, file.indexOf('.js'));
        let utilModule = require(path.join(__dirname,dir,file));

        client.utils.set(utilName, utilModule);
    }
    console.log(client.utils);
})();