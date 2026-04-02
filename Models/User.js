// handle db schema  rules define 
const joi = require('joi');
const mongoose = require('mongoose');
// Define the user schema
const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true,
    },
}, { timestamps: true }); // optional: auto createdAt & updatedAt

// Create the model
const UserModel = mongoose.model('users', UserSchema);

module.exports = UserModel;