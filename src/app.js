const express = require("express");

const config = require("./config/index");

// const dotenv = require("dotenv");
// dotenv.config();

const connectToDB = require("./config/db");
connectToDB();

const errorHandler = require("./middlewares/errorHandler");

// const cors = require("cors");

const app = express();

app.use(express.json());

// app.use(
//   cors({
//     origin: "http://localhost:5173",
//   })
// );
// app.get("/", (req, res) => {
//   res.json("This is home page");
// });
const taskRouter = require("./routes/tasks.routes");
app.use("/api/todo", taskRouter);

const authRouter = require("./routes/auth.routes");
app.use("/api/auth", authRouter);

app.use(errorHandler);
app.listen(config.port);
