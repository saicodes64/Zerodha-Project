const { Signup, Login, Logout } = require('../controllers/AuthController');
const { LoginValidation, SignupValidation } = require('../middlewares/AuthValidation');
const router = require('express').Router();
const { handleRefreshToken } = require("../util/handleRefreshToken");
// const { Refresh }  = require("../controllers/AuthController")

router.post('/logout', Logout);
router.get('/refresh', handleRefreshToken);
router.post('/signup', SignupValidation, Signup);
router.post('/login', LoginValidation, Login);

module.exports = router;
