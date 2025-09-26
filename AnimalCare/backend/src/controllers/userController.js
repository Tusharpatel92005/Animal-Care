const asyncHandler = require('express-async-handler');
const User = require('../models/User');


exports.getProfile = asyncHandler(async (req, res) => {
const user = await User.findById(req.user._id).select('-password');
res.json(user);
});


exports.updateProfile = asyncHandler(async (req, res) => {
const user = await User.findById(req.user._id);
if (!user) {
res.status(404);
throw new Error('User not found');
}
user.name = req.body.name || user.name;
user.phone = req.body.phone || user.phone;
if (req.body.password) user.password = req.body.password;
await user.save();
res.json({ message: 'Profile updated' });
});