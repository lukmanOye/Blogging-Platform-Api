const express = require('express');
const mongoose = require('mongoose');
const userRouter = require('./routes/user');
const blogRouter = require('./routes/blog');
const postRouter = require('./routes/post');

const dbURI = 'mongodb://localhost:27017/blogging-platform';

const app = express();

const PORT = process.env.PORT || 5000;

mongoose.connect(dbURI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection error:', error));

const db = mongoose.connection;
db.on('error', (error) => console.error('Connection error:', error));
db.once('open', () => console.log('Connected to MongoDB'));

app.use(express.json());
app.use('/myblog/users', userRouter);
app.use('/myblog/blogs', blogRouter); 
app.use('/myblog/posts', postRouter);
 
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong on the server' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});