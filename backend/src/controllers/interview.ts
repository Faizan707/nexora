import { Request, Response } from "express";
import {
  createInterview,
  getInterviewsByJob,
  getInterviewById,
  updateInterview,
  deleteInterview,
} from "../services/interview";
import { ForbiddenError, NotFoundError } from "../errors/http";

export const createInterviewController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const { scheduledAt, interviewType, meetingLink, notes, status } = req.body;

  if (!scheduledAt) {
    return res.status(400).json({ message: "scheduledAt is required" });
  }

  try {
    const interview = await createInterview(
      userId,
      req.params.jobId as string,
      { scheduledAt, interviewType, meetingLink, notes, status },
    );
    return res.status(201).json(interview);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to create interview:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getInterviewsByJobController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const interviews = await getInterviewsByJob(
      userId,
      req.params.jobId as string,
    );
    return res.status(200).json(interviews);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to get interviews:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getInterviewByIdController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const interview = await getInterviewById(
      userId,
      req.params.id as string,
    );
    return res.status(200).json(interview);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to get interview:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const updateInterviewController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const interview = await updateInterview(
      userId,
      req.params.id as string,
      req.body,
    );
    return res.status(200).json(interview);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to update interview:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const deleteInterviewController = async (
  req: Request,
  res: Response,
) => {
  const userId = req.user?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const result = await deleteInterview(userId, req.params.id as string);
    return res.status(200).json(result);
  } catch (error) {
    if (error instanceof NotFoundError) {
      return res.status(404).json({ message: error.message });
    }
    if (error instanceof ForbiddenError) {
      return res.status(403).json({ message: error.message });
    }
    console.error("Failed to delete interview:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
