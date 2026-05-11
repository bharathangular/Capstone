const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Get Profile
router.get('/profile', authMiddleware, userController.getProfile);

// Update Profile
router.patch('/profile', authMiddleware, userController.updateProfile);

module.exports = router;