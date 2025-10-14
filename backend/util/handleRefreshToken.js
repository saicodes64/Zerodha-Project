const jwt = require('jsonwebtoken');
const User = require('../model/UserModel');
const { createAccessToken, createRefreshToken } = require('./SecretToken');

const handleRefreshToken = async (req, res) => {
  try {
    const cookies = req.cookies;
    if (!cookies?.refreshToken)
      return res.status(401).json({ message: 'No refresh token found' });

    const refreshToken = cookies.refreshToken;
    const foundUser = await User.findOne({ refreshToken });
    if (!foundUser) return res.status(403).json({ message: 'Invalid refresh token' });

    const decoded = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    if (foundUser._id.toString() !== decoded.id)
      return res.status(403).json({ message: 'Token verification failed' });

    // Generate new tokens (rotate refresh token)
    const newAccessToken = createAccessToken(foundUser._id);
    const newRefreshToken = createRefreshToken(foundUser._id);

    foundUser.refreshToken = newRefreshToken;
    await foundUser.save();

    res.cookie('accessToken', newAccessToken, { httpOnly: true, sameSite: 'lax', maxAge: 30*60*1000 });
    res.cookie('refreshToken', newRefreshToken, { httpOnly: true, sameSite: 'lax', maxAge: 24*60*60*1000 });

    // Prevent caching
    res.set('Cache-Control', 'no-store');

    res.json({ message: 'Tokens refreshed successfully' });
  } catch (error) {
    console.error('Refresh Error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = { handleRefreshToken };