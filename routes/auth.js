const route = require('express').Router();
const { register, login, sendOtp, resetPassword, verifyOtp } = require('../controllers/auth/auth');

route.post('/register', register);
route.post('/login', login);
route.post('/send-otp', sendOtp);
route.post('/verify-otp', verifyOtp);
route.post('/reset-password', resetPassword);

module.exports = route;
