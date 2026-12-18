import { Router } from "express";
import { authenticate } from "../middlewares/auth";
import {
  getInterviewByIdController,
  updateInterviewController,
  deleteInterviewController,
} from "../controllers/interview";

const interviewRouter = Router();

interviewRouter.use(authenticate);

interviewRouter.get("/:id", getInterviewByIdController);
interviewRouter.patch("/:id", updateInterviewController);
interviewRouter.delete("/:id", deleteInterviewController);

export default interviewRouter;
