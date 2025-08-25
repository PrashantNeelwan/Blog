import express from 'express';

import { getAllBlogs,createBlog, getBlogDetail } from '../controllers/blog.controller.js';


const router = express.Router();


router.get('/',getAllBlogs);

router.post('/',createBlog);

router.get('/:blogId',getBlogDetail);


export default router;