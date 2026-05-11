const Task = require('../models/task.model');
const Project = require('../models/project.model');
const AppError = require('../utils/AppError');

const createTask = async ({ title, description, projectId, assignedTo }) => {
  const project = await Project.findById(projectId);

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  const task = await Task.create({
    title,
    description,
    project: projectId,
    assignedTo: assignedTo || null
  });

  return task;
};

const getTasksByProject = async (projectId) => {
  const tasks = await Task.find({ project: projectId })
    .populate('assignedTo', 'name email')
    .populate('project', 'name');

  return tasks;
};

const updateTaskStatus = async (taskId, status) => {
  const allowedStatuses = ['todo', 'in-progress', 'done'];

  if (!allowedStatuses.includes(status)) {
    throw new AppError('Invalid status', 400);
  }

  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  task.status = status;
  await task.save();

  return task;
};

const assignTask = async (taskId, userId) => {
  const task = await Task.findById(taskId);

  if (!task) {
    throw new AppError('Task not found', 404);
  }

  const project = await Project.findById(task.project);

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  // FIX: proper ObjectId comparison
  const isMember = project.members.some(
    (member) => member.toString() === userId
  );

  if (!isMember) {
    throw new AppError('User is not part of this project', 403);
  }

  task.assignedTo = userId;
  await task.save();

  return task;
};

module.exports = {
  createTask,
  getTasksByProject,
  updateTaskStatus,
  assignTask
};