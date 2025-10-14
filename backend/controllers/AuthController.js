const User = require('../model/UserModel');
const { createAccessToken, createRefreshToken } = require('../util/SecretToken');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// =========================
// 🧩 SIGNUP CONTROLLER
// =========================
module.exports.Signup = async (req, res) => {
  try {
    const { email, password, username, createdAt } = req.body;

    if (!email || !password || !username) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'User already exists' });
    }

    const user = await User.create({ email, password, username, createdAt });

    res
      .status(201)
      .json({ message: 'User registered successfully', success: true });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

// =========================
// 🔐 LOGIN CONTROLLER
// =========================
module.exports.Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const auth = await bcrypt.compare(password, user.password);
    if (!auth) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // --- Generate Tokens ---
    const accessToken = createAccessToken(user._id);
    const refreshToken = createRefreshToken(user._id);

    // --- Save refresh token in DB ---
    user.refreshToken = refreshToken;
    await user.save();

    // --- Send tokens via cookies ---
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 30 * 60 * 1000, // 30 min
    });

    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 24 * 60 * 60 * 1000, // 1 day
    });

    res.status(200).json({
      message: 'Login successful',
      success: true,
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};


// =========================
// 🚪 LOGOUT CONTROLLER
// =========================
module.exports.Logout = async (req, res) => {
  try {
    const cookies = req.cookies;
    if (!cookies?.refreshToken)
      return res.status(204).json({ message: 'No content' });

    const refreshToken = cookies.refreshToken;
    const foundUser = await User.findOne({ refreshToken });

    if (foundUser) {
      foundUser.refreshToken = '';
      await foundUser.save();
    }

    res.clearCookie('accessToken');
    res.clearCookie('refreshToken');
    res.json({ message: 'Logged out successfully', success : 'true'});
  } catch (error) {
    console.error('Logout Error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};