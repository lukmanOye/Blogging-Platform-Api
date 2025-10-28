const mongoose  = require('mongoose')
const blogSchema = new mongoose.Schema({
    name: {type: String, required: true},
    description: {type: String, required: true},
    owner: {type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true},
    authors: [{type: mongoose.Schema.Types.ObjectId, ref: 'user'}],
    followers: [{type: mongoose.Schema.Types.ObjectId, ref: 'user'}]
}, {timestamps: true})

module.exports = mongoose.model('blog', blogSchema)
