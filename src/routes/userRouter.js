import { Router } from "express";
import { getAllusers, getUserById } from "../controllers/usersController";

const usersRouter = Router();

usersRouter.get("/",getAllusers);
usersRouter.get("/:id",getUserById);
usersRouter.post("/",createUser);
usersRouter.put("/:id",updateUser);
usersRouter.delete("/:id",deleteUser);

export default usersRouter;