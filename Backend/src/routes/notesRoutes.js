
import express from "express";

import { getNotes, createNote, updateNote, deleteNote } from "../controller/notesController.js";



const router = express.Router();

// Define your routes here
router.get("/", getNotes);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

export default router;


// mongodb+srv://maniusers:<db_password>@cluster0.uln5kqh.mongodb.net/?appName=Cluster0