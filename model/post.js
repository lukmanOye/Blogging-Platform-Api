const mongoose = require('mongoose');
const postSchema = new mongoose.Schema({
    title: {type: String, required: true, unique: true},
    content: {type: String, required: true},
    blog: {type: mongoose.Schema.Types.ObjectId, ref: 'blog', required: true},
    author: {type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true},
    status:{type: String, enum: ['draft', 'published','scheduled'], default: 'draft'},
    scheduledAt: {type: Date},
}, {timestamps: true}) 
module.exports = mongoose.model('post', postSchema)
