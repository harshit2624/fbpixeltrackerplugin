require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: process.env.CLIENT_ORIGIN_URL,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true
}));
app.use(express.json());

const PORT = process.env.PORT || 5001;

mongoose.connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
}).then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}).catch(err => console.log('Mongoose connection error:', err));

// Added connection error logging
mongoose.connection.on('error', err => {
  console.log('Mongoose connection error:', err);
});

app.use('/api/users', require('./routes/users'));
app.use('/api/events', require('./routes/events'));

app.get('/', (req, res) => {
    res.send('API is running...');
});
