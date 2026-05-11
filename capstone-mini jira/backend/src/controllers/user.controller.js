const userService = require('../services/user.service');

const getProfile = async (req, res, next) => {
  try {
    const userId = req.user.id; // from JWT

    const user = await userService.getProfile(userId);

    res.json({
      message: 'Profile fetched successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user.id; // from auth middleware
    const updateData = req.body;

    const updatedUser = await require('../services/user.service')
      .updateProfile(userId, updateData);

    res.json({
      message: 'Profile updated successfully',
      data: updatedUser
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getProfile,
  updateProfile
};