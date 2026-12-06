const express = require("express");

const app = express();
app.use(express.json());

const userRoutes = require("./Routes/users");
const todoRoutes = require("./Routes/todo");

app.use("/users", userRoutes);
app.use("/users/:userId/todos", todoRoutes);

app.listen(3000, () => console.log("Running on port 3000"));