const jwt = require('jsonwebtoken');
const User = require('../model/UserModel');
const { createAccessToken } = require('./SecretToken')

const handleRefreshToken = async (req, res) => {
  try {
    const cookies = req.cookies;
    
    if (!cookies?.refreshToken)
      return res.status(401).json({ message: 'No refresh token found' });

    const refreshToken = cookies.refreshToken;

    const foundUser = await User.findOne({ refreshToken });
    if (!foundUser) {
      return res.status(403).json({ message: 'Invalid refresh token' });
    }

    jwt.verify(
      refreshToken,
      process.env.REFRESH_TOKEN_SECRET,
      (err, decoded) => {
        if (err || foundUser._id.toString() !== decoded.id) {
          return res.status(403).json({ message: 'Token verification failed' });
        }

        const newAccessToken = createAccessToken(foundUser._id);
        res.cookie('accessToken', newAccessToken, {
          httpOnly: true,
          sameSite: 'lax',
          maxAge: 30 * 60 * 1000, // 30 min
        });

        res.json({ message: 'Access token refreshed successfully' });
      }
    );
  } catch (error) {
    console.error('Refresh Error:', error);
    res.status(500).json({ message: 'Internal Server Error' });
  }
};

module.exports = { handleRefreshToken };