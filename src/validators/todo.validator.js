const joi = require("joi");

const createTodoSchema = joi.object({
  task: joi.string().required(),
});

const updateTodoSchema = joi.object({
  task: joi.string().required(),
  isCompleted: joi.boolean(),
});

module.exports = { createTodoSchema, updateTodoSchema };
