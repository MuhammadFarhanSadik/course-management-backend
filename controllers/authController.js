const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Helper function to generate JWT and set cookie
const generateTokenAndSetCookie = (res, userId) => {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.cookie('token', token, {
        httpOnly: true, // Prevents XSS attacks
        secure: process.env.NODE_ENV === 'production', 
        sameSite: 'strict',
        maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });
};

// 1. Register User
exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, phoneNumber } = req.body;
        
        const userExists = await User.findOne({ email });
        if (userExists) return res.status(400).json({ message: 'User already exists' });

        const user = await User.create({ name, email, password, phoneNumber });
        generateTokenAndSetCookie(res, user._id);

        res.status(201).json({
            success: true,
            data: { id: user._id, name: user.name, email: user.email, phoneNumber: user.phoneNumber }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 2. Login User
exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (user && (await user.matchPassword(password))) {
            generateTokenAndSetCookie(res, user._id);
            return res.status(200).json({
                success: true,
                data: { id: user._id, name: user.name, email: user.email }
            });
        }
        res.status(401).json({ message: 'Invalid email or password' });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// 3. Get User Profile
exports.getProfile = async (req, res) => {
    res.status(200).json({ success: true, data: req.user });
};

// 4. Update Profile
exports.updateProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
            
            if (req.body.password) {
                user.password = req.body.password; // Pre-save hook hashes this
            }

            const updatedUser = await user.save();
            res.status(200).json({
                success: true,
                data: { id: updatedUser._id, name: updatedUser.name, phoneNumber: updatedUser.phoneNumber }
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};