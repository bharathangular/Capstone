const projectService = require('../services/project.service');

const addMember = async (req, res, next) => {
  try {
    const { projectId } = req.params;
    const { userId } = req.body;

    const project = await projectService.addMemberToProject(
      projectId,
      userId
    );

    res.json({
      message: 'Member added successfully',
      data: project
    });
  } catch (error) {
    next(error);
  }
};
const createProject = async (req, res, next) => {
  try {
    const ownerId = req.user.id; // from JWT
    const { name, description } = req.body;

    const project = await projectService.createProject({
      name,
      description,
      owner: ownerId
    });

    res.status(201).json({
      message: 'Project created successfully',
      data: project
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProject,
  addMember
};