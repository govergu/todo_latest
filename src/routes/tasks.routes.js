const express = require("express");

const router = express.Router();

const {
  deleteTodo,
  createTodo,
  getTodos,
  updateTodo,
} = require("../controllers/todo.controller");
const { authMiddleware } = require("../middlewares/authMiddleware");
const { roleMiddleware } = require("../middlewares/roleMiddleware");
const {
  updateTodoSchema,
  createTodoSchema,
} = require("../validators/todo.validator");
const validate = require("../middlewares/validate");

router.get("/", authMiddleware, roleMiddleware("user", "admin"), getTodos);

router.post(
  "/",
  authMiddleware,
  roleMiddleware("user", "admin"),
  validate(createTodoSchema),
  createTodo
);

// Better: Use _id
router.delete(
  "/:id/delete",
  authMiddleware,
  roleMiddleware("user", "admin"),
  deleteTodo
);

router.patch(
  "/:id/update",
  authMiddleware,
  roleMiddleware("user", "admin"),
  validate(updateTodoSchema),
  updateTodo
);

module.exports = router;
