import { Router } from "express";
import { createBook, getAllBooks, getBookById } from "../controllers/booksController.js";

const booksRouter = Router();

booksRouter.get("/",getAllBooks);
booksRouter.get("/:id",getBookById);
booksRouter.post("/",createBook);
export default booksRouter;