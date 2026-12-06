const express = require("express");
const db = require("../Database.js");
const router = express.Router({mergeParams: true});

//Post new user
router.post("/", (req, res) => {
  if (!req.body.title || !req.body.note) {
    return res.status(400).json({ error: "title and note are required" });
  }
  //get the user by id
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(req.params.userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }
  const stmt = db.prepare("INSERT INTO todos (title, note, user_id) VALUES (?, ?, ?)");
  const info = stmt.run(req.body.title, req.body.note, req.params.userId);
  const todo = db.prepare("SELECT * FROM todos WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(todo);
});

//Get all the todos under the user
router.get("/", (req, res) => {
  const todos = db.prepare(`
    SELECT todos.id, todos.title, todos.note, todos.done, users.name AS owner
    FROM todos
    JOIN users ON todos.user_id = users.id
    WHERE todos.user_id = ?
  `).all(req.params.userId);
  res.json(todos);
});

module.exports = router;