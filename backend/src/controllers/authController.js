const User = require ('../models/User');
const {generateToken} = require('../services/tokenService');
//in this file we will write logic for user registration and login


// Register
const register = async (req, res) => {
    try {
        console.log(req.body);//receives
        const { name, email, password, role } = req.body;

        // Check if user exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, message: 'Email already exists' });
        }
console.log('=== REGISTER FUNCTION STARTED ===');

        // Create user
        const user = await User.create({ name, email, password, role: role || 'student' });

        // Generate token
        const token = generateToken(user);

        res.status(201).json({
            success: true,
            token,
            user: { id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        console.log('ERROR:', error.message);
res.status(500).json({ success: false, message: error.message });
    }
};

// Login
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email }).select('+password');
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Check password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }

        // Generate token
        const token = generateToken(user);

        res.json({
            success: true,
            token,
            user: {
                 id: user._id,
                  name: user.name,
                  email: user.email,
                   role: user.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Get current user
const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json({ success: true, user });
    } catch (error) {
    console.log('FULL ERROR:', error);  // ← This will show in terminal
    res.status(500).json({ success: false, message: error.message });  // ← Shows real error
}
};

module.exports = { register, login, getMe };

