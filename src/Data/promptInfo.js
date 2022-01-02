module.exports = {
    prmtName: {
        title: 'Event Name',
        desc: "Enter a name for this event:",
        field: [],
        thumbnailURL: null,
        imageURL: null
    },
    prmt1A: {
        title: '1. Choose a Prompt Mode',
        desc: "*React to this message to select one.*",
        field: [{
            name: '❓**Random**❓',
            value: 'Everyone gets a random prompt from one the options below',
            inline: false
        }, {
            name: '🧍**Character**🧍',
            value: 'Generates a character prompt for the artists to draw about',
            inline: false
        }, {
            name: '🦄**Creature**🦄',
            value: 'Generates a creature prompt for the artists to draw about\n> Note: The creature prompt is intended for non-humanly beings',
            inline: false
        }, {
            name: '🌃**Scenery**🌃',
            value: 'Generates a scenery prompt for the artists to draw about',
            inline: false
        }, {
            name: '💎**Object**💎',
            value: 'Generates an object prompt for the artists to draw about',
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '❓': 'random',
            '🧍': 'character',
            '🦄': 'creature',
            '🌃': 'scenery',
            '💎': 'object'
        }

    },
    prmt1B: {
        title: '1B. Choose a Prompt Theme',
        desc: "*React to this message to select one.*",
        field: [{
            name: '🦸**Anime**🦸',
            value: 'Character prompts will be from an anime',
            inline: false
        }, {
            name: '🐺**Fursona**🐺',
            value: 'Characters will be a type of furry animal',
            inline: false
        }, {
            name: '🧝**OCs**🧝',
            value: 'Artists will be asked to create a new OC from the prompt',
            inline: false
        }, {
            name: '👤**Random Character**👤',
            value: 'Generates a random character prompt\n> Themes are a WIP. More themes can and will be added.',
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '🦸': "anime",
            '🐺': "fursona",
            '🧝': "oc",
            '👤': "random"
        }
    },
    prmt2: {
        title: '2. Choose a Description Type',
        desc: "*React to this message to select one.*",
        field: [{
            name: '🖌**Normal**🖌',
            value: 'Artists are given a full description to draw from\n> Ex: ',
            inline: false
        }, {
            name: '1️⃣**One-Phrase**1️⃣',
            value: 'Generates a one phrase prompt for the artists to draw about\n> Ex: ',
            inline: false
        }, {
            name: '🎨**Custom**🎨',
            value: 'Customize what\'s in your prompt\n> Ex: ',
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '🖌': "normal",
            '1️⃣': "one-phrase",
            '🎨': "custom"
        }
    },
    prmt3: {
        title: '3. Choose a Challenge Type',
        desc: "*React to this message to select one.*",
        field: [{
            name: '🗣**One Prompt For All**🗣',
            value: 'Self explanatory',
            inline: false
        }, {
            name: '👤**Individual Prompts**👤',
            value: 'Everyone gets their own prompt',
            inline: false
        }, {
            name: '👥**Team Descriptions**👥',
            value: 'Teams of artists get their own prompt',
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '🗣': "one prompt for all",
            '👤': "individual",
            '👥': "team"
        }
    },
    deadlineCheck: {
        title: 'Event Deadline',
        desc: 'Would you like to set a deadline for yourself?',
        field: [{
            name: "React:",
            value: "✔️Yes✔️",
            inline: false
        }, {
            name: "React:",
            value: "❌No❌",
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '✔️': 'yes',
            '❌': 'no deadline'
        },
        restrict: ['main', 'side']
    },
    deadline: {
        title: 'Event Deadline',
        desc: "Please respond with a deadline for this event:\n*Note: All deadlines will be set at 12:00 PM EST on the date you enter.*",
        field: [{
            name: "Format:",
            value: "<MM/DD/YYYY>",
            inline: false
        }],
        thumbnailURL: null,
        imageURL: null
    },
    prmtConfirm: {
        title: 'Prompt Details',
        desc: "Please check below and react to confirm your selections:",
        field: [],
        thumbnailURL: null,
        imageURL: null,
        emojis: {
            '✔️': 'prompt: ',
            '❌': 'prompt: '
        }
    }
};