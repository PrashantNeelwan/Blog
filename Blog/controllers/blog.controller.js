import Blog from "../models/blog.model.js";



export const getAllBlogs = async (req, res) => {
    try {
        const data = await Blog.find();
        console.log(data);
        res.status(200).send(data); // This should send the data and end the response
    } catch (e) {
        res.status(500).send(e.message);
    }
};



export const createBlog = async (req, res) => {
    const blogData = req.body;
    console.log(blogData);

    try{
        const data = await Blog.create(blogData);
        res.status(200).send(data);
    }catch(e){
        res.status(500).send(e.message);
    }
};

export const getBlogDetail = async (req, res) => {
 
    const {blogId} =  req.params;   // {blogId} const name  we got from :/blogId
    console.log(blogId);
    try{
        const data = await Blog.findById(blogId);
        console.log(data);
        res.status(200).send(data);
    }catch(e){
        res.status(500).send(e.message);
    }


};


// export const renderBlogs = (req, res) => {
//     res.render('blogList', { blogs: [] });
// };




export const renderBlogs = async(req, res) => {
    const blogs = await Blog.find();
    res.render('blogList', {blogs });
};



export const renderBlogDetail = async(req, res) => {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId);
    console.log(blog);
    res.render('blogDetail', { blog });
};