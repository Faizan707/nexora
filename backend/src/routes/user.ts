import { Router } from "express";
import { addUserController, loginUserController } from "../controllers/user";

const userRouter = Router();

userRouter.post("/", addUserController);
userRouter.post("/login", loginUserController);

export default userRouter;
