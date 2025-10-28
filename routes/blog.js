const express = require('express');
const router = express.Router();

const Blog = require('../model/blog');
const User = require('../model/user');
router.get('/blog', async (req, res) => {
    try {
        const blogs = await Blog.find().populate('owner authors followers', 'username email');
        res.json(blogs);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/blog', async (req, res) => {
    try {
        const userId = req.body.userId;
        if (!userId) {
            return res.status(400).json({ message: 'Owner userId is required' });
        }

        const owner = await User.findById(userId);
        if (!owner) {
            return res.status(404).json({ message: 'Owner user not found' });
        } 

        const newBlog = new Blog({
            name: req.body.name,
            description: req.body.description,
            owner: userId, 
            authors: req.body.authors || [], 
            followers: req.body.followers || [] 
        });

        const savedBlog = await newBlog.save();
        res.status(201).json(savedBlog);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.get('/blog/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate('owner authors followers', 'username email');
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }
        res.json(blog);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.put('/blog/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        if (req.body.name) blog.name = req.body.name;
        if (req.body.description) blog.description = req.body.description;
        if (req.body.authors) blog.authors = req.body.authors;
        if (req.body.followers) blog.followers = req.body.followers;

        const updatedBlog = await blog.save();
        res.json(updatedBlog);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});


router.delete('/blog/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);
        if (!blog) {
            return res.status(404).json({ message: 'Blog not found' });
        }

        await blog.remove();
        res.json({ message: 'Blog deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;