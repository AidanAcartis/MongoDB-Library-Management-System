const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// SIGNUP (register)
const signup = async (req, res) => {
    try {
        const { name, firstname, email, password, role } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: 'Email already in use' });

        //Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            name, 
            firstname, 
            email, 
            password: hashedPassword,
            role: role || 'user'
        });

        await newUser.save()

        res.status(201).json({ message: 'User created successfully', user: newUser });
    } catch (err) {
    res.status(400).json({ message: err.message });
  }
};


// LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        // Check password
        const valid = await bcrypt.compare(password, user.password);
        if (!valid) return res.status(400).json({ message: 'Invalid credentials' });

        // Generate JWT Token
        const token = jwt.sign(
            { id: user._id, role: user.role },
            process.env.JWT_SECRET || 'secretkey',
            { expiresIn: '1d' }
        );

        res.json({ message: 'Login successful', token, user });
    } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports = { signup, login };