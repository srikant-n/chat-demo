const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['online', 'offline', 'busy', 'away', 'invisible'],
        default: 'online'
    }
});

module.exports = mongoose.model('User', userSchema);