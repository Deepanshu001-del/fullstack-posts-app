require("dotenv").config();
console.log("MONGO URI:", process.env.MONGO_URI);
const express = require("express");
const mongoose = require("mongoose");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const Post = require("./models/Post");

app.get("/fetch-posts", async (req, res) => {
  const response = await axios.get("https://jsonplaceholder.typicode.com/posts");
  await Post.deleteMany();
  await Post.insertMany(response.data);
  res.send("Posts saved");
});

app.get("/posts", async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

app.get("/posts/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.json(post);
});

app.listen(5000, () => console.log("Server running"));
const WebSocket = require("ws");

const wss =new WebSocket("wss://your-app.onrender.com")

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on("message", async (message) => {
    const query = message.toString();

    const results = await Post.find({
      title: { $regex: query, $options: "i" }
    });

    ws.send(JSON.stringify(results));
  });
});