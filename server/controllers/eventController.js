const Event = require('../models/Event');
const User = require('../models/User');

const createEvent = async (req, res) => {
    const { storeUrl, eventName, product } = req.body;

    try {
        const newEvent = new Event({
            storeUrl,
            eventName,
            product,
        });

        const event = await newEvent.save();
        res.json(event);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

const getEvents = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        const events = await Event.find({ storeUrl: user.storeUrl }).sort({ createdAt: -1 });
        res.json(events);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

module.exports = {
    createEvent,
    getEvents,
};
