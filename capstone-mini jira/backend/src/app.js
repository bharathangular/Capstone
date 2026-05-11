const express = require('express');
const app = express(); // ← Express APPLICATION instance
const authRoutes = require('./routes/auth.routes');
const testRoutes = require('./routes/test.routes');
const adminRoutes = require('./routes/admin.routes');
const userRoutes = require('./routes/user.routes');
const projectRoutes = require('./routes/project.routes');
const taskRoutes = require('./routes/task.routes');

app.use(express.json());
// Always place app.use(express.json()) at the top before your routes — otherwise routes defined before it won't have access to req.body. ✅
app.use('/api/auth', authRoutes); //route prefix
app.use('/api/admin', adminRoutes);
app.use('/api/test', testRoutes);
app.use('/api/user', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);

app.use((err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  res.status(err.statusCode).json({
    status: err.status,
    message: err.message
  });
});
module.exports = app;