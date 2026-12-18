import { Router } from "express";
import { authenticate } from "../middlewares/auth";
import {
  createJobController,
  getJobsController,
  getJobByIdController,
  updateJobController,
  deleteJobController,
} from "../controllers/job";
import {
  createInterviewController,
  getInterviewsByJobController,
} from "../controllers/interview";

const jobRouter = Router();

jobRouter.use(authenticate);

jobRouter.post("/", createJobController);
jobRouter.get("/", getJobsController);

// Nested interview routes before /:id
jobRouter.post("/:jobId/interviews", createInterviewController);
jobRouter.get("/:jobId/interviews", getInterviewsByJobController);

jobRouter.get("/:id", getJobByIdController);
jobRouter.patch("/:id", updateJobController);
jobRouter.delete("/:id", deleteJobController);

export default jobRouter;
