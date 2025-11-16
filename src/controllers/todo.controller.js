const taskModel = require("../models/task.model");
const AppError = require("../utils/appError");

exports.getTodos = async (req, res, next) => {
  try {
    const user = req.user._id;
    const userRole = req.user.role;

    let query = userRole === "admin" ? {} : { user };

    const todos = await taskModel.find(query);

    if (!todos || todos.length === 0)
      return next(new AppError(404, "Todos not found"));

    res.status(200).json({ todos });
  } catch (error) {
    next(new AppError(500, "Error getting todos"));
  }
};

exports.createTodo = async (req, res, next) => {
  //   const user = req.user._id;
  try {
    const { task } = req.body;
    const newTodo = await taskModel.create({
      task: task,
      user: req.user._id,
    });

    res.status(200).json(newTodo);
  } catch (error) {
    next(new AppError(400, "Error creating new Todo"));
  }
};

exports.updateTodo = async (req, res, next) => {
  const { id } = req.params;
  const { task, isCompleted } = req.body;

  try {
    const todo = await taskModel.findById(id);

    if (!todo) {
      return next(new AppError(404, "Todo not found"));
    }

    //RBAC setup
    const isOwner = todo.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isAdmin && !isOwner)
      return next(new AppError(403, "Now allowed for this access"));

    // Update the fields
    if (task !== undefined) todo.task = task;
    if (isCompleted !== undefined) todo.isCompleted = isCompleted;

    await todo.save();
    //   const updatedTask = await taskModel
    res.status(200).json({ todo });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Internal server error" });
  }
};

exports.deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;

    const todo = await taskModel.findById(id);

    if (!todo) {
      return next(new AppError(404, "Todo not found"));
    }

    const isOwner = todo.user.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";
    if (!isAdmin && !isOwner)
      return next(new AppError(403, "Not allowed for this access"));

    await todo.deleteOne();

    res.status(200).json({ message: "Deleted successfully" });
  } catch (err) {
    next(new AppError(500, "Server error"));
  }
};
