const asyncHandler = require('express-async-handler');
const Appointment = require('../models/Appointment');


exports.book = asyncHandler(async (req, res) => {
const { animalId, date, reason } = req.body;
const appointment = await Appointment.create({ animal: animalId, user: req.user._id, date, reason });
res.status(201).json(appointment);
});


exports.getForUser = asyncHandler(async (req, res) => {
const appointments = await Appointment.find({ user: req.user._id }).populate('animal');
res.json(appointments);
});


exports.getAll = asyncHandler(async (req, res) => {
const appointments = await Appointment.find().populate('animal user vet');
res.json(appointments);
});


exports.updateStatus = asyncHandler(async (req, res) => {
const appt = await Appointment.findById(req.params.id);
if (!appt) { res.status(404); throw new Error('Not found'); }
appt.status = req.body.status || appt.status;
appt.vet = req.user._id;
await appt.save();
res.json(appt);
});