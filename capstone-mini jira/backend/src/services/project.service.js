const Project = require('../models/project.model');
const User = require('../models/user.model');
const AppError = require('../utils/AppError');

const createProject = async ({ name, description, owner }) => {
  const project = await Project.create({
    name,
    description,
    owner,
    members: [owner]
  });

  return project;
};

const addMemberToProject = async (projectId, userId) => {
  const project = await Project.findById(projectId);

  if (!project) {
    throw new AppError('Project not found', 404);
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  // FIX: proper ObjectId comparison
  const isAlreadyMember = project.members.some(
    (member) => member.toString() === userId
  );

  if (isAlreadyMember) {
    throw new AppError('User already in project', 409);
  }

  project.members.push(userId);
  await project.save();

  return project;
};

module.exports = {
  createProject,
  addMemberToProject
};