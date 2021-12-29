const mongoose = require("mongoose");

const reqString = {
    type: String,
    required: true
};
const optString = {
    type: String,
    required: false
};

const eventSchema = new mongoose.Schema({
    eventName: reqString,
    eventType: reqString,
    eventDetails: {
        promptMode: reqString,
        promptTheme: optString,
        descType: reqString,
        chalType: reqString
    },
    deadline: optString,
    dateCreated: reqString,
    creator: reqString,
    artists: [String]
});

module.exports = mongoose.model['Event'] || mongoose.model('Event', eventSchema, 'Event');