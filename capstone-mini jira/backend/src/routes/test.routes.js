const express = require('express');
const router = express.Router();

const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.get('/protected', authMiddleware, (req, res) => {
  res.json({
    message: 'You accessed protected route',
    user: req.user
  });
});

router.get(
  '/admin-only',
  authMiddleware,
  roleMiddleware('admin'),
  (req, res) => {
    res.json({
      message: 'Welcome Admin!'
    });
  }
);

module.exports = router;