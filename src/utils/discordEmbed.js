const { MessageEmbed } = require('discord.js');

module.exports = async (title, desc = '', fields = [], thumbnailURL = null, imageURL = null, color = '#a600fc') => {
    const embed = new MessageEmbed()
        .setColor(color)
        .setTitle(title);

    if (desc) embed.setDescription(desc);

    if (fields) {
        fields.forEach((field) => {
            if(field) embed.addField(field.name, field.value, field.inline);
        });
    }

    if (thumbnailURL) {
        embed.setThumbnail(thumbnailURL);
    }

    if (imageURL) {
        embed.setImage(thumbnailURL);
    }

    const embedObj = { embeds: [embed] };

    return embedObj;
};