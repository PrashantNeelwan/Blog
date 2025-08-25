import express from 'express';
import connectToDB from './config/dbConnection.js';

import BlogRoutes from './routes/blog.routes.js';

import { renderBlogs, renderBlogDetail} from './controllers/blog.controller.js';

import { config } from 'dotenv';

config();
const app = express();

app.set('view engine', 'ejs');    //it is the template engine

app.use(express.json()); 

app.get('/ping',(req,res)=>{
    res.status(200).send('server is up');
})


app.get('/blogs', renderBlogs);
app.get('/blog/:blogId', renderBlogDetail);

app.use('/api/blog', BlogRoutes);

app.all('*', (req,res)=>{
    res.status(404).send('Page Not Found')
})

app.listen(5030,async ()=>{
    await connectToDB();
    console.log(`Server is running on port http://localhost:5030`);
})