const express = require('express');
const router = express.Router();
const { registerUser, loginUser, createUserByAdmin } = require('../controllers/userController');
const adminAuth = require('../middleware/adminAuth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.post('/create-user', adminAuth, createUserByAdmin);

module.exports = router;
