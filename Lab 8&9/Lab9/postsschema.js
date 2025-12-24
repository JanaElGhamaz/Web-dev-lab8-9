const mongoose =require("mongoose");

const postsSchema = new mongoose.Schema({
    name: string,
    content: string,
});

module.exports = mongoose.model("Posts", postsSchema);