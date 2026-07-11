const express = require("express");
const router = express.Router();
const messages = require("../db");

router.get("/", (req, res) => {
  res.render("newMessage", { title: "Mini Message Board" });
});
router.post("/", (req, res) => {
  console.log("POST received");
  messages.push({
    text: req.body.text,
    user: req.body.user,
    added: new Date(),
  });
  res.redirect("/");
});

module.exports = router;
