const express = require("express");
const path = require("path");

const app = express();
const indexRouter = require("./routes/index");
const newMessagesRouter = require("./routes/newMessage");

const PORT = process.env.PORT || 8000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use("/", indexRouter);
app.use("/new", newMessagesRouter);

app.listen(PORT);
