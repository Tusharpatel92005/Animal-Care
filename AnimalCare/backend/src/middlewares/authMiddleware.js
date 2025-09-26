const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');


const protect = asyncHandler(async (req, res, next) => {
let token;
const auth = req.headers.authorization;
if (auth && auth.startsWith('Bearer ')) token = auth.split(' ')[1];
if (!token) {
res.status(401);
throw new Error('Not authorized, no token');
}
try {
const decoded = jwt.verify(token, process.env.JWT_SECRET);
req.user = await User.findById(decoded.id).select('-password');
next();
} catch (err) {
res.status(401);
throw new Error('Invalid token');
}
});


const authorize = (...roles) => (req, res, next) => {
if (!req.user) return res.status(401).json({ message: 'Not authenticated' });
if (!roles.includes(req.user.role)) return res.status(403).json({ message: 'Forbidden' });
next();
};


module.exports = { protect, authorize };