// A Simple Express JS TODO Application

// Import all dependencies
import express from "express";           
import dotenv from "dotenv";             // For environment variables
import todos_router from "./routes/todo.js"; // Import our todo routes

// Load environment variables from .env file
dotenv.config(); 

// Read APP_PORT and APP_NAME from .env 
const PORT = process.env.APP_PORT || 3000;
const APP_NAME = process.env.APP_NAME || "express-todo";

// Initialize express app
const app = express();

// Custom middleware to log requests

// This will run for every incoming request
app.use((req, res, next) => {
  console.log(`${APP_NAME} API Hit on URL: ${req.originalUrl}`);
  next(); // Pass control to next middleware/route
});

// Middleware to parse incoming JSON requests
app.use(express.json());

// Use the todos router (all routes will start with /api)
app.use("/api", todos_router);

// Start the server
app.listen(PORT, () => {
  console.log(`Server started on PORT ${PORT}`);
});