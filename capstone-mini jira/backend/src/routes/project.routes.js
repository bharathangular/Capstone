const express = require('express');
const router = express.Router();

const projectController = require('../controllers/project.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.post(
    '/',
    authMiddleware,
    roleMiddleware('admin'),
    projectController.createProject
);

router.post(
    '/:projectId/add-member',
    authMiddleware,
    roleMiddleware('admin'),
    projectController.addMember
);

module.exports = router;