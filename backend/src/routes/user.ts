import { Router } from "express";
import { addUserController } from "../controllers/user";

const userRouter = Router();

userRouter.post("/", addUserController);

export default userRouter;
