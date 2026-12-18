import { prisma } from "../lib/prisma";
import { CreateInterview, UpdateInterview } from "../types/interview";
import { ForbiddenError, NotFoundError } from "../errors/http";

const interviewSelect = {
  id: true,
  applicationId: true,
  scheduledAt: true,
  interviewType: true,
  meetingLink: true,
  notes: true,
  status: true,
  createdAt: true,
} as const;

const assertJobOwnership = async (userId: string, jobId: string) => {
  const job = await prisma.jobApplication.findUnique({
    where: { id: jobId },
    select: { id: true, userId: true },
  });

  if (!job) {
    throw new NotFoundError("Job application not found");
  }

  if (job.userId !== userId) {
    throw new ForbiddenError("You do not own this job application");
  }

  return job;
};

export const createInterview = async (
  userId: string,
  jobId: string,
  data: CreateInterview,
) => {
  await assertJobOwnership(userId, jobId);

  return prisma.interview.create({
    data: {
      applicationId: jobId,
      scheduledAt: new Date(data.scheduledAt),
      interviewType: data.interviewType,
      meetingLink: data.meetingLink,
      notes: data.notes,
      status: data.status,
    },
    select: interviewSelect,
  });
};

export const getInterviewsByJob = async (userId: string, jobId: string) => {
  await assertJobOwnership(userId, jobId);

  return prisma.interview.findMany({
    where: { applicationId: jobId },
    select: interviewSelect,
    orderBy: { scheduledAt: "asc" },
  });
};

export const getInterviewById = async (userId: string, interviewId: string) => {
  const interview = await prisma.interview.findUnique({
    where: { id: interviewId },
    select: {
      ...interviewSelect,
      application: {
        select: { userId: true },
      },
    },
  });

  if (!interview) {
    throw new NotFoundError("Interview not found");
  }

  if (interview.application.userId !== userId) {
    throw new ForbiddenError("You do not own this interview");
  }

  const { application: _application, ...rest } = interview;
  return rest;
};

export const updateInterview = async (
  userId: string,
  interviewId: string,
  data: UpdateInterview,
) => {
  await getInterviewById(userId, interviewId);

  return prisma.interview.update({
    where: { id: interviewId },
    data: {
      ...data,
      scheduledAt:
        data.scheduledAt !== undefined
          ? new Date(data.scheduledAt)
          : undefined,
    },
    select: interviewSelect,
  });
};

export const deleteInterview = async (userId: string, interviewId: string) => {
  await getInterviewById(userId, interviewId);

  await prisma.interview.delete({
    where: { id: interviewId },
  });

  return { message: "Interview deleted" };
};
