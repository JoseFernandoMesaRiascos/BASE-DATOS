import { Router } from "express";
import booksRouter from "./booksRouter.js";
import authorsRouter from "./authors.Router.js";

const router = Router();
router.use("/books",booksRouter);
router.use("/authors", authorsRouter);


export default  router;

