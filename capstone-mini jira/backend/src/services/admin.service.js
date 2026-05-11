const User = require('../models/user.model');
const AppError = require('../utils/AppError');

const approveUser = async (userId) => {
  const user = await User.findById(userId);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  user.status = 'active';
  await user.save();

  return user;
};

module.exports = {
  approveUser
};