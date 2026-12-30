const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcrypt');

router.post('/register', signup);
router.post('/login', login);

/**
 * Function: signup
 * Purpose: register user account
 */
async function signup(req, res) {
  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);

    const newUser = new User({
      ...req.body,
      password: hashedPassword
    });
    const user = await newUser.save();
    const { password, ...safeUser } = user._doc;

    return res.status(201).json(safeUser);
  } catch (err) {
    console.error('signup(500): error saving user:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

/**
 * Function: login
 * Purpose: log in a user to their account
 */
async function login(req, res) {
  try {
    const user = await User.findOne({ username: req.body.username });
    if (!user) {
      return res.status(404).json('Invalid credentials!');
    }

    const validPassword = await bcrypt.compare(req.body.password, user.password);
    if (!validPassword) {
      return res.status(401).json('Invalid credentials!');
    }

    const { password, ...safeUser } = user._doc;
    return res.status(200).json(safeUser);
  } catch (err) {
    console.error('login(500): login failed:', err.message);
    return res.status(500).json({ error: err.message });
  }
}

module.exports = router;
