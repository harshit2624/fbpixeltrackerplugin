const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
require('dotenv').config({ path: __dirname + '/.env' });

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });

        const username = 'Harshit21';
        const password = 'Harshit@4321';
        const storeUrl = 'harshit.myshopify.com'; // Placeholder store URL

        let user = await User.findOne({ username });

        if (user) {
            console.log('Admin user with this username already exists.');
            if (user.role !== 'admin') {
                user.role = 'admin';
                await user.save();
                console.log('User role updated to admin.');
            }
            mongoose.connection.close();
            return;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        user = new User({
            username,
            email: null,
            password: hashedPassword,
            storeUrl,
            role: 'admin',
        });

        await user.save();
        console.log('Admin user created successfully.');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error creating admin user:', error);
        mongoose.connection.close();
    }
};

createAdmin();