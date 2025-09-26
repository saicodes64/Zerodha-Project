const { Signup } = require("../controllers/AuthController");
const { Login } = require("../controllers/AuthController");
const {LoginValidation, SignupValidation} = require('../middlewares/AuthValidation')
const router = require("express").Router();

router.post("/signup", SignupValidation, Signup);
router.post("/login",LoginValidation, Login);

module.exports = router;