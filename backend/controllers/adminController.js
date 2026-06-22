const User = require("../models/User");
const Task = require("../models/Task");

exports.getAdminStats = async (req, res) => {
  try {
    const userCount = await User.countDocuments();
    const taskCount = await Task.countDocuments();

    res.status(200).json({
      success: true,
      userCount,
      taskCount,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getUsersWithTasks = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .lean();

    const tasks = await Task.find()
      .select("title status priority dueDate user")
      .lean();

    const tasksByUser = tasks.reduce((acc, task) => {
      const userId = String(task.user);

      if (!acc[userId]) {
        acc[userId] = [];
      }

      acc[userId].push(task);
      return acc;
    }, {});

    const usersWithTasks = users.map((user) => ({
      ...user,
      id: String(user._id),
      tasks: tasksByUser[String(user._id)] || [],
    }));

    res.status(200).json({
      success: true,
      users: usersWithTasks,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
