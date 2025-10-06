const express = require('express');
const router = express.Router();

const controller = require('../controllers/userController');
const { validateUserRegistration, validateUserLogin } = require('../validators/userValidator');

router.post('/api/register', validateUserRegistration, controller.registerUser);
router.post('/api/login', validateUserLogin, controller.loginUser);

module.exports = router;