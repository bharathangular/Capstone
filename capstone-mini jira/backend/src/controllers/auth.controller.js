const authService = require('../services/auth.service');

const signup = async (req, res, next) => {
  try {
    const user = await authService.signupUser(req.body);

    res.status(201).json({
      message: 'User registered successfully',
      data: user
    });
  } catch (error) {
    next(error);
  }
};
const login = async (req, res, next) => {
  try {
    const result = await authService.loginUser(req.body);

    res.status(200).json({
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signup,
  login
};