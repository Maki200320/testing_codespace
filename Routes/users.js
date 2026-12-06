const express = require("express");
const db = require("../Database.js");
const router = express.Router();



router.post("/", (req,res)=>{
  if(!req.body.name){
    return res.status(400).json({error: "Name is Requiree...."});
  };
  const stmt = db.prepare("INSERT INTO users (name) VALUES (?)");
  const info = stmt.run(req.body.name);
  const user = db.prepare("SELECT * FROM users WHERE id = ?").get(info.lastInsertRowid);
  res.status(201).json(user);
});

//get all the users
router.get("/", (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  res.json(users);
});

module.exports = router;