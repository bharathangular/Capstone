const taskService = require('../services/task.service');

const createTask = async (req, res, next) => {
  try {
    const { title, description, projectId, assignedTo } = req.body;

    const task = await taskService.createTask({
      title,
      description,
      projectId,
      assignedTo
    });

    res.status(201).json({
      message: 'Task created successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};
const getTasksByProject = async (req, res, next) => {
  try {
    const { projectId } = req.params;

    const tasks = await taskService.getTasksByProject(projectId);

    res.json({
      message: 'Tasks fetched successfully',
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};
const updateTaskStatus = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    const task = await taskService.updateTaskStatus(taskId, status);

    res.json({
      message: 'Task status updated successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};
const assignTask = async (req, res, next) => {
  try {
    const { taskId } = req.params;
    const { userId } = req.body;

    const task = await taskService.assignTask(taskId, userId);

    res.json({
      message: 'Task assigned successfully',
      data: task
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  assignTask
};