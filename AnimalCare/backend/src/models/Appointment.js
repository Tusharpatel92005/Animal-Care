const mongoose = require('mongoose');


const appointmentSchema = new mongoose.Schema({
animal: { type: mongoose.Schema.Types.ObjectId, ref: 'Animal', required: true },
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
vet: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
date: { type: Date, required: true },
reason: { type: String },
status: { type: String, enum: ['pending', 'confirmed', 'completed', 'cancelled'], default: 'pending' },
createdAt: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Appointment', appointmentSchema);