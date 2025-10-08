// All TODO-related API routes

// Import all controllers from controllers folder
import {
  get_todos_controller,      // Handles fetching todos (all or by ID)
  post_todos_controller,     // Handles creating new todos
  update_todo_controller,    // Handles updating existing todos
  delete_todo_controller     // Handles deleting todos
} from "../controllers/index.js";

import express from "express";

// Create an instance of the router
const router = express.Router();

/*
Why /todos is plural?
In REST, endpoints represent resources.
Plural is used because it’s usually a collection (like a table in DB).
Example: "todos" table → /todos API.
*/

// GET all todos
// URL: GET /api/todos

router.get("/todos", get_todos_controller);

// ===============================
// GET a specific todo by ID
// URL: GET /api/todos/:id
// ===============================
router.get("/todos/:id", get_todos_controller);

// ===============================
// CREATE new todos
// URL: POST /api/todos
// ===============================
router.post("/todos", post_todos_controller);

// ===============================
// UPDATE a specific todo by ID
// URL: PUT /api/todos/:id
// ===============================
router.put("/todos/:id", update_todo_controller);

// ===============================
// DELETE a specific todo by ID
// URL: DELETE /api/todos/:id
// ===============================
router.delete("/todos/:id", delete_todo_controller);

// Export router so index.js can use it
export default router;
