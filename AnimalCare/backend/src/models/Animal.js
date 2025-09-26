const mongoose = require('mongoose');


const animalSchema = new mongoose.Schema({
name: { type: String, required: true },
species: { type: String, required: true },
age: { type: Number },
description: { type: String },
owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
photos: [{ type: String }],
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Animal', animalSchema);