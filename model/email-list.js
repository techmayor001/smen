const mongoose = require('mongoose');

const email_listSchema = new mongoose.Schema({
    subscriber_list: {
        type: String,
        required: true,
        unique: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const EmailList = mongoose.model('EmailList', email_listSchema);

module.exports = EmailList;