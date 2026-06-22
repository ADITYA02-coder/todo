const { body } = require("express-validator");

exports.taskValidation = [
  body("title")
    .optional()
    .notEmpty()
    .withMessage("Task title cannot be empty"),

  body("status")
    .optional()
    .isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Invalid status"),

  body("priority")
    .optional()
    .isIn(["Low", "Medium", "High"])
    .withMessage("Invalid priority"),
];