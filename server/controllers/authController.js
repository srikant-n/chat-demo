const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');

const generateToken = (payload) => {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: 360000 },
            (err, token) => {
                if (err) reject(err);
                resolve(token);
            }
        );
    });
};

const authController = {
    register: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { username, email, password } = req.body;

        try {
            let user = await User.findOne({ email });

            if (user) {
                return res.status(400).json({ errors: [{ msg: 'Email already exists' }] });
            }

            const newUser = new User({
                username,
                email,
                password
            });

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(newUser.password, salt);

            newUser.password = hashedPassword;

            await newUser.save();

            const token = await generateToken({ user: { id: newUser.id } });
            if (token) {
                return res.status(201).json({ token, user: newUser });
            } else {
                return res.status(500).send('Server error');
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error');
        }
    },

    login: async (req, res) => {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const { email, password } = req.body;

        try {
            let user = await User.findOne({ email });

            if (!user) {
                return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
            }

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                return res.status(400).json({ errors: [{ msg: 'Invalid Credentials' }] });
            }

            const payload = {
                user: {
                    id: user.id
                }
            };


            generateToken(payload)
                .then(token => res.json({ token, user: { id: user.id, username: user.username, email: user.email } }))
                .catch(err => {
                    console.error(err.message);
                    res.status(500).send('Server error');
                });
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error');
        }
    },

    autoLogin: async (req, res) => {
        try {
            const token = req.header('x-auth-token');
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            const user = await User.findById(decoded.user.id).select('-password');
            if (!user) {
                return res.status(400).json({ errors: [{ msg: 'Invalid token' }] });
            }
            const newToken = await generateToken({ user: { id: user.id } });
            if (newToken) {
                res.json({ token: newToken, user });
            } else {
                return res.status(500).send('Server error');
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).send('Server error');
        }
    },
};

module.exports = authController;
