# Blog Project

This is a simple Blog application built with Node.js, Express, MongoDB, and EJS.

## Features

- Create, read, update, and delete blog posts
- View all blogs and individual blog details
- MongoDB database integration using Mongoose
- EJS templating for server-side rendering

## Setup

1. **Clone the repository**
2. **Install dependencies**
   ```
   npm install
   ```
3. **Configure environment variables**
   - Create a `.env` file with your MongoDB URI and other secrets

4. **Start the server**
   ```
   npm start
   ```
   or
   ```
   nodemon index.js
   ```

## Folder Structure

- `/controllers` - Route handlers for blogs
- `/models` - Mongoose schemas and models
- `/routes` - Express route definitions
- `/views` - EJS templates
- `/database` - MongoDB connection setup

## API Endpoints

- `GET /api/blog` - Get all blogs (JSON)
- `POST /api/blog` - Create a new blog
- `GET /api/blog/:blogId` - Get blog by ID
- `PUT /api/blog/:blogId` - Update blog by ID
- `DELETE /api/blog/:blogId` - Delete blog by ID

## Web Pages

- `/blogs` - List all blogs (EJS)
- `/blog/:blogId` - Blog detail page (EJS)