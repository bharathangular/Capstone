const User = require('../models/user.model');

const getProfile = async (userId) => {
    const user = await User.findById(userId).select('-password');

    if (!user) {
        throw new Error('User not found');
    }

    return user;
};
const updateProfile = async (userId, updateData) => {
    const allowedUpdates = ['name'];

    const filteredData = {};

    Object.keys(updateData).forEach((key) => {
        if (allowedUpdates.includes(key)) {
            filteredData[key] = updateData[key];
        }
    });

    const user = await User.findByIdAndUpdate(
        userId,
        filteredData,
        { new: true }
    ).select('-password');

    if (!user) {
        throw new Error('User not found');
    }

    return user;
};

module.exports = {
  getProfile,
  updateProfile
};