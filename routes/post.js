const express = require("express");
const router = express.Router();
const User = require("../model/user"); 
const Post = require("../model/post");

router.get("/posts", async (req, res) => {
  try {
    const posts = await User.find().populate("posts", "title content createdAt");
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/posts", async (req, res) => {
  try {
    const userId = req.body.userId;
    if (!userId) {
      return res.status(400).json({ message: "UserId is required" });
    }
    const existingUser = await User.findById(userId);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    const newPost = new Post({
      title: req.body.title,
      content: req.body.content,
      blog: req.body.blog,
      author: userId,
      status: req.body.status || "draft",
      scheduledAt: req.body.scheduledAt || null,
    });
    const savedPost = await newPost.save();
    if (existingUser.posts) {
      existingUser.posts.push(savedPost._id);
      await existingUser.save();
    }
    res.status(201).json(savedPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get("/posts/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/posts/:id", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }
    const userId = req.body.userId;
    if (!userId) {
      return res.status(400).json({ message: "UserId is required" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    if (post.author.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized: Only the author can update" });
    }
    post.title = req.body.title || post.title;
    post.content = req.body.content || post.content;
    post.blog = req.body.blog || post.blog;
    post.status = req.body.status || post.status;
    post.scheduledAt = req.body.scheduledAt || post.scheduledAt;
    const savedPost = await post.save();
    res.json(savedPost);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete("/posts/:id", async (req, res) => {
  try {
    const userId = req.body.userId;
    if (!userId) {
      return res.status(400).json({ message: "UserId is required" });
    }
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const deletedPost = await Post.findByIdAndDelete(req.params.id);
    if (!deletedPost) {
      return res.status(404).json({ message: "Post not found" });
    }
    if (deletedPost.author.toString() !== userId) {
      return res.status(403).json({ message: "Unauthorized: Only the author can delete" });
    }
    res.json({ message: "Post deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;