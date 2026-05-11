const express = require('express');
const router = express.Router();

const taskController = require('../controllers/task.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Create Task
router.post(
  '/',
  authMiddleware,
  taskController.createTask
);
router.get(
  '/project/:projectId',
  authMiddleware,
  taskController.getTasksByProject
);
router.patch(
  '/:taskId/status',
  authMiddleware,
  taskController.updateTaskStatus
);
router.patch(
  '/:taskId/assign',
  authMiddleware,
  taskController.assignTask
);

module.exports = router;