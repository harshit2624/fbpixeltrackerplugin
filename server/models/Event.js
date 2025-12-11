const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
    storeUrl: {
        type: String,
        required: true,
    },
    eventName: {
        type: String,
        required: true,
    },
    product: {
        name: {
            type: String,
        },
        title: {
            type: String,
        },
        image: {
            type: String,
        },
    }
}, {
    timestamps: true,
});

module.exports = mongoose.model('Event', EventSchema);
