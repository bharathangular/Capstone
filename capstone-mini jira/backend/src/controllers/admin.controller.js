const adminService = require('../services/admin.service');

const approveUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await adminService.approveUser(userId);

    res.json({
      message: 'User approved successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  approveUser
};