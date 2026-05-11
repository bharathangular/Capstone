const express = require('express');
const router = express.Router();

const adminController = require('../controllers/admin.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.patch(
  '/approve-user/:userId',
  authMiddleware,
  roleMiddleware('admin'),
  adminController.approveUser
);

module.exports = router;