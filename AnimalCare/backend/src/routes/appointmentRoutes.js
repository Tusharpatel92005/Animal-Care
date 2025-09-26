    const express = require('express');
    const router = express.Router();
    const Booking = require('../models/booking'); // exact lowercase

    // Create a booking
    router.post('/', async (req, res) => {
    const { serviceId, serviceTitle, customerName, email, phone, petName, petType, date, time } = req.body;

    try {
        const booking = await Booking.create({
        serviceId,
        serviceTitle,
        customerName,
        email,
        phone,
        petName,
        petType,
        date,
        time
        });

        res.status(201).json({ message: 'Booking successful!', booking });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Booking failed', error: err.message });
    }
    });

    module.exports = router;
