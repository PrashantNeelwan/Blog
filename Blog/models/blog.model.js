import { Schema, model } from "mongoose";

const BlogSchema = new Schema({
    title :{
        type : String,
        required: true,
    },
    description : {
        type : String,
        required: true,

    },
    image: {
        type : String,
        required: true,

    },
    authorName : {
        type : String,
        required: true,

    },
},
    {
        timestamps : true  // createdAt and updatedAt fields will be added

    });

const Blog = model('Blog', BlogSchema); // collection name will become blogs

export default Blog;
