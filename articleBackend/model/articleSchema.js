const mongoose = require("mongoose");

const articleSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    content:{
        type:String,
        required:true,
    },
    status:{
        type:String,
        enum:['draft','published','archived'],
        default:'draft',
    }
},{timestamps:true});

module.exports = mongoose.model("Article",articleSchema);
