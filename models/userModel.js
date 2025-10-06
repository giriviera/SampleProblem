const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    id: { type: String, required: true, unique:true },
    username: { type: String, required: true, trime: true },
    password: { type: String, required: true },
})