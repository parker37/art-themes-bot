const { MessageEmbed } = require('discord.js');

module.exports = async (title, desc, fieldName, fieldValue, inline, thumbnailURL, imageURL) => {
    const embed = new MessageEmbed()
        .setColor('#a600fc')
        .setTitle(title)
        .setDescription(desc);
    
    if (fieldName && fieldValue && inline) {
        embed.addField(fieldName, fieldValue, inline);
    }

    if (thumbnailURL) {
        embed.setThumbnail(thumbnailURL);
    }

    if (imageURL) {
        embed.setImage(thumbnailURL);
    }

    return embed;
};